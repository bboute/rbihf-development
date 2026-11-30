import type {StructureBuilder, StructureResolver} from 'sanity/structure'
import {pathwayPages} from '../../content/pathwayPages'
import {pageCopyPages, photoPages} from './schemaTypes/pageCopy'
import {FAQ_TOPICS} from './schemaTypes/siteContent'
import {LANGUAGES} from './schemaTypes/languages'

const list = (S: StructureBuilder, type: string, title: string) =>
  S.listItem().title(title).schemaType(type).child(S.documentTypeList(type).title(title))

/* The website's content first, in the order editors need it. Types the new
   public website no longer uses are kept (nothing is deleted) under
   "Not on the website". */
export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Page texts & photos (NL · FR · EN)')
        .child(
          S.list()
            .title('Pages')
            .items([
              S.listItem()
                .title('Search all texts')
                .schemaType('pageText')
                .child(S.documentTypeList('pageText').title('All texts')),
              S.divider(),
              ...pageCopyPages.map((page) => {
                const photos = photoPages.find((p) => p.id === page.id)
                const texts = S.documentTypeList('pageText')
                  .title(`Texts · ${page.title}`)
                  .filter('_type == "pageText" && page == $page')
                  .params({page: page.id})
                  .defaultOrdering([{field: 'order', direction: 'asc'}])
                return S.listItem()
                  .title(page.title)
                  .child(
                    photos
                      ? S.list()
                          .title(page.title)
                          .items([
                            S.listItem()
                              .title('Photos')
                              .child(
                                S.document()
                                  .schemaType('pagePhotos')
                                  .documentId(`photos-${page.id}`)
                                  .initialValueTemplate('pagePhotos-page', {page: page.id}),
                              ),
                            S.listItem().title('Texts').child(texts),
                          ])
                      : texts,
                  )
              }),
            ]),
        ),
      S.listItem()
        .title('News')
        .schemaType('post')
        .child(
          S.list()
            .title('News')
            .items([
              ...LANGUAGES.map((l) =>
                S.listItem()
                  .title(l.title)
                  .schemaType('post')
                  .child(
                    S.documentTypeList('post')
                      .title(`News · ${l.title}`)
                      .filter('_type == "post" && language == $language')
                      .params({language: l.id})
                      .defaultOrdering([{field: 'publishedAt', direction: 'desc'}]),
                  ),
              ),
              S.divider(),
              list(S, 'post', 'All news'),
            ]),
        ),
      S.listItem()
        .title('Calendar')
        .child(
          S.list()
            .title('Calendar')
            .items([list(S, 'event', 'Events'), list(S, 'exhibitionGame', 'Games')]),
        ),
      S.listItem()
        .title('Staff')
        .schemaType('staffMember')
        .child(
          S.documentTypeList('staffMember')
            .title('Staff')
            .defaultOrdering([{field: 'order', direction: 'asc'}]),
        ),
      S.listItem()
        .title('Questions (FAQ)')
        .schemaType('faqItem')
        .child(
          S.list()
            .title('Questions by topic')
            .items([
              S.listItem()
                .title('All questions')
                .child(S.documentTypeList('faqItem').title('All questions')),
              S.divider(),
              ...FAQ_TOPICS.map((t) =>
                S.listItem()
                  .title(t.title)
                  .child(
                    S.documentTypeList('faqItem')
                      .title(t.title)
                      .filter('_type == "faqItem" && topic == $topic')
                      .params({topic: t.value})
                      .defaultOrdering([{field: 'order', direction: 'asc'}])
                      .initialValueTemplates([S.initialValueTemplateItem('faqItem-topic', {topic: t.value})]),
                  ),
              ),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title('Home page video')
        .child(S.document().schemaType('homePage').documentId('home-page')),
      list(S, 'talentPoolCategory', 'Programmes (used to tag events)'),
      S.divider(),
      S.listItem()
        .title('Not on the website')
        .child(
          S.list()
            .title('Not on the website')
            .items([
              S.listItem()
                .title('Old hub pages')
                .child(
                  S.list()
                    .title('Old hub pages')
                    .items([
                      S.listItem()
                        .title('Talent Pool Page')
                        .child(S.document().schemaType('talentPoolPage').documentId('talent-pool-page')),
                      S.listItem()
                        .title('National Teams Page')
                        .child(S.document().schemaType('nationalTeamsPage').documentId('national-teams-page')),
                      ...pathwayPages.map((page) =>
                        S.listItem()
                          .title(`${page.kind === 'talent-pool' ? 'Talent Pool' : 'National team'} · ${page.label}`)
                          .child(S.document().schemaType('pathwayPage').documentId(page.id)),
                      ),
                    ]),
                ),
              S.listItem()
                .title('Event labels')
                .child(S.document().schemaType('eventLabels').documentId('event-labels')),
              list(S, 'announcement', 'Announcements (coach portal)'),
              list(S, 'guide', 'Guides (coach portal)'),
              list(S, 'fundamentalCategory', 'Fundamental categories (coach portal)'),
              list(S, 'skillCategory', 'Skill categories (coach portal)'),
              list(S, 'talentPoolDocument', 'Talent Pool documents'),
              list(S, 'page', 'Static pages'),
            ]),
        ),
    ])

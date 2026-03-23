import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import LeafletMap from './LeafletMap'
import type { CollectionDefinition, Wonder } from '../data/wonders'

type WonderExplorerProps = {
  collections: CollectionDefinition[]
  wonders: Wonder[]
}

const panelClass =
  'border border-black/10 bg-[rgba(255,252,246,0.82)] backdrop-blur-xl'

const pillClass =
  'rounded-full bg-black/5 px-3 py-2 text-[0.82rem] text-wonder-muted'

function getWonderLinks(wonder: Wonder) {
  return {
    tripAdvisor: wonder.links?.tripAdvisor,
    googleMaps: wonder.links?.googleMaps,
    wikipedia: wonder.links?.wikipedia,
  }
}

type WonderLinkPillProps = {
  href: string
  label: string
  children: ReactNode
  tooltipAlign?: 'left' | 'center' | 'right'
}

function WonderLinkPill({
  href,
  label,
  children,
  tooltipAlign = 'center',
}: WonderLinkPillProps) {
  const tooltipPositionClass =
    tooltipAlign === 'left'
      ? 'left-0 translate-x-0'
      : tooltipAlign === 'right'
        ? 'right-0 translate-x-0'
        : 'left-1/2 -translate-x-1/2'

  return (
    <a
      aria-label={label}
      className="group relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-wonder-ink transition duration-150 ease-out hover:-translate-y-px hover:border-wonder-accent/30 hover:text-wonder-accent"
      href={href}
      onClick={(event) => event.stopPropagation()}
      rel="noreferrer"
      target="_blank"
      title={label}
    >
      {children}
      <span
        className={`pointer-events-none absolute -top-11 hidden rounded-full bg-[rgba(17,33,43,0.92)] px-3 py-1 text-[0.72rem] font-medium whitespace-nowrap text-white shadow-[0_8px_20px_rgba(17,33,43,0.2)] group-hover:block group-focus-visible:block ${tooltipPositionClass}`}
      >
        {label}
      </span>
    </a>
  )
}

export default function WonderExplorer({
  collections,
  wonders,
}: WonderExplorerProps) {
  const [activeCollectionId, setActiveCollectionId] = useState(
    collections[0]?.id ?? '',
  )
  const [activeWonderId, setActiveWonderId] = useState('')
  const selectionSourceRef = useRef<'list' | 'map' | null>(null)
  const wonderCardRefs = useRef(new Map<string, HTMLElement>())

  const activeCollection =
    collections.find((collection) => collection.id === activeCollectionId) ??
    collections[0]

  const collectionWonders = activeCollection
    ? wonders.filter((wonder) =>
        wonder.collections.includes(activeCollection.id),
      )
    : []

  const activeWonder = collectionWonders.find(
    (wonder) => wonder.id === activeWonderId,
  )

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search)
    const requestedCollection = searchParams.get('collection')
    const requestedWonder = searchParams.get('wonder')

    if (
      requestedCollection &&
      collections.some((collection) => collection.id === requestedCollection)
    ) {
      setActiveCollectionId(requestedCollection as CollectionDefinition['id'])
    }

    if (requestedWonder) {
      setActiveWonderId(requestedWonder)
    }
  }, [collections])

  useEffect(() => {
    if (!collectionWonders.length) {
      setActiveWonderId('')
      return
    }

    if (
      activeWonderId &&
      !collectionWonders.some((wonder) => wonder.id === activeWonderId)
    ) {
      setActiveWonderId('')
    }
  }, [activeCollectionId, activeWonderId, collectionWonders])

  useEffect(() => {
    if (selectionSourceRef.current !== 'map' || !activeWonderId) {
      return
    }

    const activeCard = wonderCardRefs.current.get(activeWonderId)
    activeCard?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    })
  }, [activeWonderId])

  useEffect(() => {
    if (!activeCollection) {
      return
    }

    const searchParams = new URLSearchParams(window.location.search)
    searchParams.set('collection', activeCollection.id)

    if (activeWonder) {
      searchParams.set('wonder', activeWonder.id)
    } else {
      searchParams.delete('wonder')
    }

    const query = searchParams.toString()
    const nextUrl = query
      ? `${window.location.pathname}?${query}`
      : window.location.pathname

    window.history.replaceState({}, '', nextUrl)
  }, [activeCollection, activeWonder])

  function handleListSelect(wonderId: string) {
    selectionSourceRef.current = 'list'
    setActiveWonderId((currentWonderId) =>
      currentWonderId === wonderId ? '' : wonderId,
    )
  }

  function handleMapSelect(wonderId: string) {
    selectionSourceRef.current = 'map'
    setActiveWonderId((currentWonderId) =>
      currentWonderId === wonderId ? '' : wonderId,
    )
  }

  return (
    <div className="min-h-screen text-wonder-ink lg:flex lg:h-[100dvh] lg:flex-col lg:overflow-hidden">
      {collections.length > 1 ? (
        <header className="w-full border-b border-black/10 bg-white/40 px-4 py-4 sm:px-6 lg:shrink-0">
          <nav
            aria-label="Wonder collections"
            className="flex flex-wrap gap-3"
            role="tablist"
          >
            {collections.map((collection) => {
              const count = wonders.filter((wonder) =>
                wonder.collections.includes(collection.id),
              ).length
              const isActive = collection.id === activeCollection?.id

              return (
                <button
                  aria-selected={isActive}
                  className="grid min-w-0 flex-1 gap-1.5 rounded-full border border-transparent bg-white/45 px-[18px] py-4 text-left text-wonder-ink transition duration-150 ease-out hover:-translate-y-px hover:border-black/10 aria-selected:border-wonder-accent/20 aria-selected:bg-white/90 aria-selected:shadow-[0_12px_30px_rgba(17,33,43,0.08)] sm:min-w-[180px] sm:flex-none"
                  key={collection.id}
                  onClick={() => setActiveCollectionId(collection.id)}
                  role="tab"
                  type="button"
                >
                  <span className="text-[0.98rem] font-bold">
                    {collection.title}
                  </span>
                  <small className="text-[0.78rem] text-wonder-muted">
                    {count} wonders
                  </small>
                </button>
              )
            })}
          </nav>
        </header>
      ) : null}

      <main className="grid w-full grid-cols-1 gap-0 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(430px,38vw)_minmax(0,1fr)]">
        <aside className={`${panelClass} flex min-h-0 flex-col border-x-0 border-t-0 p-5 sm:p-6 lg:h-full lg:border-0 lg:pl-7 lg:pr-4 lg:py-7`}>
          {activeCollection ? (
            <>
              <div className="shrink-0 border-b border-black/10 pb-5">
                <h2 className="font-serif text-[clamp(1.9rem,4vw,2.8rem)] leading-[0.98] tracking-[-0.03em]">
                  {activeCollection.title}
                </h2>
              </div>

              <div
                aria-label="Wonder locations"
                className="mt-5 grid min-h-0 flex-1 gap-3 overflow-y-auto pt-1 pr-4"
              >
                {collectionWonders.map((wonder) => {
                  const isActive = wonder.id === activeWonder?.id
                  const links = getWonderLinks(wonder)

                  return (
                    <article
                      ref={(element) => {
                        if (element) {
                          wonderCardRefs.current.set(wonder.id, element)
                        } else {
                          wonderCardRefs.current.delete(wonder.id)
                        }
                      }}
                      className="grid gap-3 rounded-[20px] border border-transparent bg-white/55 p-[18px] text-left transition duration-200 ease-out hover:translate-x-[3px] hover:border-black/10 data-[active=true]:border-wonder-accent/25 data-[active=true]:bg-white/95 data-[active=true]:p-5 data-[active=true]:shadow-[0_18px_40px_rgba(17,33,43,0.08)]"
                      data-active={isActive}
                      key={wonder.id}
                      onClick={() => handleListSelect(wonder.id)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          handleListSelect(wonder.id)
                        }
                      }}
                      role="button"
                      tabIndex={0}
                    >
                      <span className="grid gap-2">
                        <strong className="text-base leading-[1.2]">
                          {wonder.name}
                        </strong>
                        <span className="leading-7 text-wonder-muted">
                          {wonder.summary}
                        </span>
                        <span className="flex flex-wrap gap-2.5">
                          <em className={pillClass}>{wonder.location}</em>
                        </span>
                      </span>

                      {isActive ? (
                        <span className="grid gap-4 pt-1">
                          <span className="overflow-hidden rounded-[18px] border border-black/10 bg-[linear-gradient(135deg,rgba(227,236,230,0.9),rgba(243,236,224,0.92))]">
                            {wonder.image ? (
                              <img
                                alt={wonder.name}
                                className="h-56 w-full object-cover"
                                src={wonder.image}
                              />
                            ) : (
                              <span className="flex h-56 items-end bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.75),transparent_40%),linear-gradient(135deg,rgba(214,228,229,0.75),rgba(240,231,215,0.88))] p-4">
                                <span className="max-w-[24ch] rounded-full bg-white/80 px-3 py-2 text-[0.8rem] text-wonder-muted shadow-[0_8px_20px_rgba(17,33,43,0.08)]">
                                  Add a `wonder.image` URL in the data to show a photo here.
                                </span>
                              </span>
                            )}
                          </span>

                          <span className="flex flex-wrap gap-2.5">
                            {links.tripAdvisor ? (
                              <WonderLinkPill
                                href={links.tripAdvisor}
                                label="Open on TripAdvisor"
                                tooltipAlign="left"
                              >
                                <svg
                                  aria-hidden="true"
                                  className="h-[1.35rem] w-[1.35rem]"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                >
                                  <circle
                                    cx="8"
                                    cy="10"
                                    r="3.25"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                  />
                                  <circle
                                    cx="16"
                                    cy="10"
                                    r="3.25"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                  />
                                  <path
                                    d="M10.6 10h2.8M6.2 6.7 12 4.8l5.8 1.9M8 13.6l4 4 4-4"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.8"
                                  />
                                </svg>
                              </WonderLinkPill>
                            ) : null}

                            {links.googleMaps ? (
                              <WonderLinkPill
                                href={links.googleMaps}
                                label="Open on Google Maps"
                                tooltipAlign="center"
                              >
                                <svg
                                  aria-hidden="true"
                                  className="h-[1.35rem] w-[1.35rem]"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    d="M12 20c3.9-4.6 5.8-8 5.8-10.4A5.8 5.8 0 1 0 6.2 9.6C6.2 12 8.1 15.4 12 20Z"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                  />
                                  <circle
                                    cx="12"
                                    cy="9.6"
                                    r="2.2"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                  />
                                </svg>
                              </WonderLinkPill>
                            ) : null}

                            {links.wikipedia ? (
                              <WonderLinkPill
                                href={links.wikipedia}
                                label="Open on Wikipedia"
                                tooltipAlign="right"
                              >
                                <span
                                  aria-hidden="true"
                                  className="font-serif text-[1.1rem] font-semibold leading-none"
                                >
                                  W
                                </span>
                              </WonderLinkPill>
                            ) : null}
                          </span>
                        </span>
                      ) : null}
                    </article>
                  )
                })}
              </div>
            </>
          ) : null}
        </aside>

        <section className={`${panelClass} min-w-0 border-x-0 border-b-0 p-3 sm:p-4 lg:h-full lg:border-0 lg:py-5 lg:pr-5 lg:pl-2`}>
          {activeCollection ? (
            <LeafletMap
              activeCollection={activeCollection}
              activeWonderId={activeWonder?.id}
              onSelectWonder={handleMapSelect}
              wonders={collectionWonders}
            />
          ) : null}
        </section>
      </main>
    </div>
  )
}

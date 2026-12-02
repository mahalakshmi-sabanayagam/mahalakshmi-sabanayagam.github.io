---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

<div class="publications-page">

  <div class="pub-filters" role="group" aria-label="Filter publications by topic" hidden>
    <button class="pub-filter" type="button" data-topic="all" aria-pressed="true">All</button>
    <button class="pub-filter" type="button" data-topic="foundations" aria-pressed="false">Foundations</button>
    <button class="pub-filter" type="button" data-topic="ai-safety" aria-pressed="false">AI Safety</button>
    <button class="pub-filter" type="button" data-topic="efficiency" aria-pressed="false">Efficiency</button>
    <button class="pub-filter" type="button" data-topic="spectral-graph-theory" aria-pressed="false">Spectral Graph Theory</button>
    <button class="pub-filter" type="button" data-topic="chapters-lecture-notes" aria-pressed="false">Chapters / Lecture notes</button>
  </div>
  <div class="screen-reader-text" role="status" data-publication-status></div>

  <p class="pub-note"><sup>*</sup> Equal contribution</p>
  <p data-publication-empty hidden>No publications match this topic.</p>

  {% assign grouped_publications = site.data.publications.publications | group_by: "year" %}

  {% for group in grouped_publications %}
    <section class="pub-year-section" data-publication-group>

      <h2 class="pub-year">{{ group.name }}</h2>

      <div class="pub-list">
        {% for pub in group.items %}

          <article class="publication-card" data-publication-topics="{{ pub.topics | join: ' ' | escape }}">

            <h3 class="pub-title">
              {{ pub.title }}
            </h3>

            <div class="pub-authors">
              {{ pub.authors }}
            </div>

            <div class="pub-details">

              {% for venue in pub.venues %}
                <div class="pub-meta-row">

                  <span
                    class="pub-venue"
                    {% if venue.full %}
                    title="{{ venue.full }}"
                    {% endif %}
                  >
                    {{ venue.label }}
                  </span>

                  {% if venue.highlights %}
                    {% for highlight in venue.highlights %}
                      <span class="pub-highlight pub-highlight--{{ highlight.type }}">
                        {% if highlight.type == "spotlight" or highlight.type == "award" %}
                          <i class="fas fa-star" aria-hidden="true"></i>
                        {% endif %}
                        {{ highlight.label }}
                      </span>
                    {% endfor %}
                  {% endif %}

                  {% if forloop.first and pub.links %}
                    <span class="pub-links">
                      {% for link in pub.links %}
                        <a
                          class="pub-action"
                          href="{{ link.url }}"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {% if link.icon %}
                            <i class="{{ link.icon }}" aria-hidden="true"></i>
                          {% endif %}
                          {{ link.label }}
                        </a>
                      {% endfor %}
                    </span>
                  {% endif %}

                </div>
              {% endfor %}

            </div>

          </article>

        {% endfor %}
      </div>

    </section>
  {% endfor %}


  <section class="pub-preprints" data-publication-group>

    <h2 class="pub-section-title">Preprints</h2>

    <div class="pub-list">
      {% for pub in site.data.publications.preprints %}

        <article class="publication-card publication-card--preprint" data-publication-topics="{{ pub.topics | join: ' ' | escape }}">

          <h3 class="pub-title">
            {{ pub.title }}
          </h3>

          <div class="pub-authors">
            {{ pub.authors }}
          </div>

          <div class="pub-meta-row">

            <span class="pub-venue pub-venue--preprint">
              Preprint
            </span>

            {% if pub.links %}
              <span class="pub-links">
                {% for link in pub.links %}
                  <a
                    class="pub-action"
                    href="{{ link.url }}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {% if link.icon %}
                      <i class="{{ link.icon }}" aria-hidden="true"></i>
                    {% endif %}
                    {{ link.label }}
                  </a>
                {% endfor %}
              </span>
            {% endif %}

          </div>

        </article>

      {% endfor %}
    </div>

  </section>

</div>

<script src="{{ '/assets/js/publication-filters.js' | relative_url }}" defer></script>

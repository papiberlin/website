---
layout: page
title: Eltern Ressourcen
permalink: /:locale/resourcen/
description: Willkommen bei unseren Eltern Ressourcen. Hier sammeln wir Links zu Webseiten, die wir für hilfreich halten.
---

<div class="intro-block">
  <p>
    Willkommen bei unseren Eltern Ressourcen. Hier sammeln wir Links zu
    Webseiten, die wir für hilfreich halten. Bis jetzt sind schon
    {{ site.data.resources | size }} zusammengekommen.
  </p>
</div>

{% assign sortedItems = site.data.resource_categories | sort_natural: "title_de" %}

<div class="tile-grid tile-grid--categories tile-grid--compact">
{% for category in sortedItems %}
  {% assign link_count = 0 %}
  {% for resource in site.data.resources %}
    {% if resource.categories contains category.id or resource.pinned contains category.id %}
      {% assign link_count = link_count | plus: 1 %}
    {% endif %}
  {% endfor %}
  <a class="tile-card tile-card--link" href="/resourcen/{{ category.id }}/">
    <div class="tile-card-icon"><i class="fa {{ category.icon }}" aria-hidden="true"></i></div>
    <div class="tile-card-body">
      <h2>{{ category.title_de }}</h2>
      <p>{{ category.description_de }}</p>
      <span class="tile-card-more">{{ link_count }} {% if link_count == 1 %}{{ "resources.link" | t }}{% else %}{{ "resources.links" | t }}{% endif %}</span>
    </div>
  </a>
{% endfor %}
</div>

{% render "resources_missing" %}

---
layout: page
title: Parenting Resources
permalink: /:locale/resourcen/
description: Welcome to our parenting resources. Here we collect links to websites that we think are helpful.
---

<div class="intro-block">
  <p>
    Welcome to our parenting resources. Here we collect links to websites that
    we think are helpful. So far we collected {{ site.data.resources | size }}.
  </p>
</div>

{% assign sortedItems = site.data.resource_categories | sort_natural: "title_en" %}

<div class="tile-grid tile-grid--categories tile-grid--compact">
{% for category in sortedItems %}
  {% assign link_count = 0 %}
  {% for resource in site.data.resources %}
    {% if resource.categories contains category.id or resource.pinned contains category.id %}
      {% assign link_count = link_count | plus: 1 %}
    {% endif %}
  {% endfor %}
  <a class="tile-card tile-card--link" href="/en/resourcen/{{ category.id }}/">
    <div class="tile-card-icon"><i class="fa {{ category.icon }}" aria-hidden="true"></i></div>
    <div class="tile-card-body">
      <h2>{{ category.title_en }}</h2>
      <p>{{ category.description_en }}</p>
      <span class="tile-card-more">{{ link_count }} {% if link_count == 1 %}{{ "resources.link" | t }}{% else %}{{ "resources.links" | t }}{% endif %}</span>
    </div>
  </a>
{% endfor %}
</div>

{% render "resources_missing" %}

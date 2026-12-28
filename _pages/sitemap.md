---
layout: academic
title: Sitemap
permalink: /sitemap/
---
<div>
  <ul>
    {% for item in site.data.navigation.main %}
      <li><a href="{{ item.url | relative_url }}">{{ item.title | capitalize }}</a></li>
    {% endfor %}
  </ul>
  {% for collection in site.collections %}
    {% if collection.docs.size > 0 and collection.output %}
      <h2>{{ collection.label | capitalize }}</h2>
      <ul>
        {% for doc in collection.docs reversed %}
          <li><a href="{{ doc.url | relative_url }}">{{ doc.title | escape }}</a></li>
        {% endfor %}
      </ul>
    {% endif %}
  {% endfor %}
  <p><a href="{{ '/sitemap.xml' | relative_url }}">XML Sitemap</a></p>
</div>

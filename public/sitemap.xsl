<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:html="http://www.w3.org/TR/REC-html40"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml" lang="zh-CN">
      <head>
        <title>网站地图 Sitemap | 机场翻 JICHANGFAN</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="robots" content="noindex, follow" />
        <style type="text/css">
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
            color: #0f172a;
            background: #f8fafc;
            margin: 0;
            padding: 32px 20px;
            line-height: 1.6;
          }
          .container {
            max-width: 1120px;
            margin: 0 auto;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 16px;
            padding: 28px 32px;
            box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04);
          }
          .header {
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 18px;
            margin-bottom: 22px;
          }
          .badge {
            display: inline-block;
            font-size: 12px;
            font-weight: 600;
            color: #1d4ed8;
            background: #eff6ff;
            border: 1px solid #bfdbfe;
            border-radius: 9999px;
            padding: 2px 10px;
            margin-bottom: 8px;
          }
          h1 {
            font-size: 22px;
            margin: 0 0 6px 0;
            color: #0f172a;
          }
          p {
            margin: 0;
            font-size: 14px;
            color: #475569;
          }
          a {
            color: #2563eb;
            text-decoration: none;
          }
          a:hover {
            text-decoration: underline;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13px;
          }
          th {
            text-align: left;
            background: #f1f5f9;
            color: #334155;
            font-weight: 600;
            padding: 10px 12px;
            border-bottom: 1px solid #cbd5e1;
          }
          td {
            padding: 9px 12px;
            border-bottom: 1px solid #f1f5f9;
            color: #334155;
          }
          tr:hover td {
            background: #f8fafc;
          }
          .mono {
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            font-size: 12px;
            color: #475569;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <span class="badge">XML Sitemap · 机场翻 JICHANGFAN</span>
            <h1>网站地图（jichangfan.blog）</h1>
            <p>
              供 Google、Bing 等搜索引擎抓取的标准化 XML 网站地图。返回
              <a href="https://jichangfan.blog/">网站首页</a>
              <xsl:if test="sitemap:sitemapindex">
                · 当前索引包含 <strong><xsl:value-of select="count(sitemap:sitemapindex/sitemap:sitemap)"/></strong> 个子网站地图。
              </xsl:if>
              <xsl:if test="sitemap:urlset">
                · 当前共收录 <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong> 个公开页面。
              </xsl:if>
            </p>
          </div>

          <xsl:if test="sitemap:sitemapindex">
            <table>
              <thead>
                <tr>
                  <th>子网站地图地址 (Sitemap URL)</th>
                  <th style="width: 220px;">最后更新时间 (Last Modified)</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                  <tr>
                    <td>
                      <xsl:variable name="loc"><xsl:value-of select="sitemap:loc"/></xsl:variable>
                      <a href="{$loc}"><xsl:value-of select="sitemap:loc"/></a>
                    </td>
                    <td class="mono"><xsl:value-of select="sitemap:lastmod"/></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>

          <xsl:if test="sitemap:urlset">
            <table>
              <thead>
                <tr>
                  <th>页面地址 (URL)</th>
                  <th style="width: 80px;">权重</th>
                  <th style="width: 100px;">更新频率</th>
                  <th style="width: 220px;">最后更新时间</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td>
                      <xsl:variable name="loc"><xsl:value-of select="sitemap:loc"/></xsl:variable>
                      <a href="{$loc}"><xsl:value-of select="sitemap:loc"/></a>
                    </td>
                    <td class="mono"><xsl:value-of select="sitemap:priority"/></td>
                    <td class="mono"><xsl:value-of select="sitemap:changefreq"/></td>
                    <td class="mono"><xsl:value-of select="sitemap:lastmod"/></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>

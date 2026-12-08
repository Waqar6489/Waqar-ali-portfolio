-- 0005_service_details.sql : case_studies.details column + service detail content (owner-approved scope, no guarantees)
alter table case_studies add column if not exists details jsonb not null default '{}'::jsonb;

update services s set details = v.details::jsonb from (values
 ('landing-page-development', '{"problem":"Visitors leave when a page is unclear, slow or hard to act on.","solution":"A focused, responsive page with a clear message, sensible structure and an obvious next step.","technologies":["Next.js","React","Tailwind CSS","WordPress"]}'),
 ('website-development', '{"problem":"A business needs a credible online presence that is easy to navigate and to keep up to date.","solution":"A responsive multi-page website with clear navigation and content you can manage.","technologies":["Next.js","React","WordPress","Supabase"]}'),
 ('web-application-development', '{"problem":"A process that depends on spreadsheets or manual steps needs a dedicated tool.","solution":"A functional web application with a suitable frontend, backend, database and authentication.","technologies":["Python","Django","Flask","React","Next.js","PostgreSQL"]}'),
 ('wordpress-woocommerce-development', '{"problem":"A business wants to sell or publish online without building everything from scratch.","solution":"A custom WordPress site or WooCommerce store, with custom plugin work where needed.","technologies":["WordPress","WooCommerce","Elementor","MySQL","Custom plugins"]}'),
 ('product-mvp-development', '{"problem":"An idea needs a practical first version before a larger investment.","solution":"Requirements planning, then a focused first version with frontend and backend integration.","technologies":["Next.js","React","Python","Django","Supabase"]}'),
 ('blog-content-website-development', '{"problem":"Publishing is slow when content is hard to edit and organise.","solution":"A content site with categories, a publishing workflow and an SEO-friendly structure.","technologies":["Next.js","WordPress","Supabase"]}'),
 ('website-maintenance-optimization', '{"problem":"Sites slow down, break on some devices or fall out of date.","solution":"Regular updates, responsive fixes, performance improvements and technical upkeep.","technologies":["WordPress","Next.js","Git"]}'),
 ('technical-seo-implementation', '{"problem":"A site may be hard for search engines to read, even when the content is good.","solution":"Technical foundations: metadata, semantic structure, sitemap and indexing readiness, and performance basics. No ranking is promised.","technologies":["Next.js","WordPress","HTML semantics"]}')
) as v(slug, details) where s.slug = v.slug;

insert into service_features (service_id, text, display_order)
select s.id, f.text, f.ord from services s join (values
 ('landing-page-development','Responsive layout for mobile and desktop',1),('landing-page-development','Clear call-to-action structure',2),('landing-page-development','Contact or enquiry form',3),('landing-page-development','Fast loading and clean markup',4),
 ('website-development','Responsive multi-page design',1),('website-development','Clear navigation and page structure',2),('website-development','Content you can update',3),('website-development','Contact form integration',4),
 ('web-application-development','Frontend and backend development',1),('web-application-development','Database design and integration',2),('web-application-development','User authentication where needed',3),('web-application-development','REST API development',4),
 ('wordpress-woocommerce-development','Custom WordPress themes and layouts',1),('wordpress-woocommerce-development','WooCommerce store setup',2),('wordpress-woocommerce-development','Custom plugin development',3),('wordpress-woocommerce-development','Elementor page building',4),
 ('product-mvp-development','Requirements planning',1),('product-mvp-development','Focused first-version scope',2),('product-mvp-development','Frontend development',3),('product-mvp-development','Backend integration',4),
 ('blog-content-website-development','Category and tag management',1),('blog-content-website-development','Draft and publish workflow',2),('blog-content-website-development','SEO-friendly page structure',3),('blog-content-website-development','Rich text editing',4),
 ('website-maintenance-optimization','Content and plugin updates',1),('website-maintenance-optimization','Responsive improvements',2),('website-maintenance-optimization','Performance optimization',3),('website-maintenance-optimization','Technical fixes',4),
 ('technical-seo-implementation','Page titles and meta descriptions',1),('technical-seo-implementation','Semantic HTML structure',2),('technical-seo-implementation','XML sitemap and robots.txt',3),('technical-seo-implementation','Performance fundamentals',4)
) as f(slug, text, ord) on f.slug = s.slug;

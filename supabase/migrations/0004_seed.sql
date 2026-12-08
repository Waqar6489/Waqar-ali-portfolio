-- 0004_seed.sql : starter content, ONLY facts supplied by the owner. Edit/replace from the admin dashboard.
-- No outcomes, statistics, testimonials or client names are invented.

insert into profiles (full_name, title, bio, public_email, github_url, linkedin_url, available_for_work)
values ('Waqar Ali', 'Software Engineer | Full-Stack Web Developer',
  'Software Engineering graduate focused on building functional, user-friendly and business-oriented digital solutions.',
  'waqarali6489@gmail.com', 'https://github.com/Waqar6489',
  'https://www.linkedin.com/in/waqar-ali-software-engineer/', false);

-- Projects (descriptions limited to what the owner stated; covers added later via admin)
with p as (
  insert into projects (slug, title, short_description, category, cover_image_path, cover_image_alt, my_role, featured, status, display_order) values
  ('qoutify', 'Qoutify', 'A cost estimation platform built with WordPress, Elementor and WooCommerce, extended with custom plugin development.', 'WordPress',
     '/assets/images/projects/qoutify-case-study.png', 'Qoutify project presentation graphic', null, true, 'published', 1),
  ('soft-tech-digital-group-website', 'Soft Tech Digital Group Website', 'A company website built with React and Django, including backend APIs and administrative functionality.', 'Full-Stack Development',
     null, null, null, true, 'published', 2),
  ('za-food-industries', 'ZA Food Industries', 'A WordPress business website with product presentation.', 'WordPress',
     null, null, null, true, 'published', 3),
  ('langchain-ai-chatbot', 'LangChain AI Chatbot', 'A chatbot built with Python, Streamlit, Groq and LangChain, featuring context memory and document chunking.', 'AI Applications',
     null, null, null, true, 'published', 4)
  returning id, slug)
insert into project_technologies (project_id, name, display_order)
select p.id, t.name, t.ord from p join (values
  ('qoutify','WordPress',1),('qoutify','Elementor',2),('qoutify','WooCommerce',3),('qoutify','Custom Plugin',4),
  ('soft-tech-digital-group-website','React',1),('soft-tech-digital-group-website','Django',2),('soft-tech-digital-group-website','REST APIs',3),
  ('za-food-industries','WordPress',1),
  ('langchain-ai-chatbot','Python',1),('langchain-ai-chatbot','Streamlit',2),('langchain-ai-chatbot','Groq',3),('langchain-ai-chatbot','LangChain',4)
) as t(slug, name, ord) on t.slug = p.slug;

-- Services
insert into services (slug, title, description, icon, status, display_order) values
('landing-page-development','Landing Page Development','Professional, responsive landing pages designed around business objectives, user experience and clear conversion paths.','layout-template','published',1),
('website-development','Website Development','Modern business websites with responsive layouts, clear navigation and manageable content.','globe','published',2),
('web-application-development','Web Application Development','Functional web applications using suitable frontend and backend technologies.','app-window','published',3),
('wordpress-woocommerce-development','WordPress & WooCommerce Development','Custom WordPress websites, business websites and e-commerce experiences.','shopping-cart','published',4),
('product-mvp-development','Product / MVP Development','Help turn an idea into a practical first version through requirements planning, frontend development and backend integration.','rocket','published',5),
('blog-content-website-development','Blog & Content Website Development','Content-driven websites with category management, publishing workflows and SEO-friendly structures.','newspaper','published',6),
('website-maintenance-optimization','Website Maintenance & Optimization','Website updates, responsive improvements, performance optimization and technical maintenance.','wrench','published',7),
('technical-seo-implementation','Technical SEO Implementation','Technical website improvements, metadata, semantic structure, indexing readiness and performance fundamentals.','search-check','published',8);

-- Global FAQs
insert into faqs (question, answer, status, display_order) values
('What type of websites and applications do you develop?','Landing pages, business websites, content and blog websites, WordPress and WooCommerce sites, and custom web applications with a frontend, backend and database.','published',1),
('Which technologies do you work with?','Python (Django and Flask), React, Next.js, TypeScript, WordPress and WooCommerce, and databases such as MySQL, PostgreSQL and Supabase. If a project needs something outside my current strengths, I will tell you honestly before we start.','published',2),
('Do you develop WordPress and WooCommerce websites?','Yes. I build custom WordPress business websites and WooCommerce stores, including custom plugin work.','published',3),
('Can you develop a custom web application?','Yes. We define the requirements together, then I build the frontend, backend and database integration in suitable technologies.','published',4),
('Can you work with an existing website?','In many cases, yes. I can review what you have and help with updates, responsive improvements, performance and technical fixes. I will confirm what is realistic after seeing it.','published',5),
('How does your development process work?','Six steps: discovery, planning, structure and design, development, testing, and deployment with handover.','published',6),
('Do you offer website maintenance?','Yes: updates, responsive improvements, performance optimization and technical maintenance. Scope is agreed per project.','published',7),
('How can I discuss a project with you?','Use the contact form on this website with a short description of your goals, and I will reply to discuss your requirements.','published',8);

-- Certificates: metadata only. Upload files via admin. The two ID-bearing certificates stay DRAFT until redacted copies are uploaded.
insert into certificates (title, issuer, issue_date, credential_id, status, display_order) values
('Web Development Internship Training', 'GAO Tek Inc.', '2025-12-27', 'GAO-ALI-WAQ-20250821-BRY', 'published', 1),
('Digital Marketing Internship Training', 'GAO Tek Inc.', '2025-12-27', 'GAO-ALI-WAQ-20250821-BRY', 'published', 2),
('Certificate of Completion: Three-Month Internship', 'GAO Tek Inc.', '2025-12-27', 'GAO-ALI-WAQ-20250821-BRY', 'published', 3),
('Certificate of Achievement: Best Intern of the Month', 'GAO Tek Inc.', '2025-12-02', 'GAO-ALI-20251121', 'published', 4),
('IT Essentials', 'Cisco Networking Academy / Riphah International University', '2025-01-12', null, 'published', 5),
('WordPress Course (3 months, online)', 'Professional Freelancing Training Program (PFTP)', '2023-10-12', null, 'draft', 6),
('Soft Skills Training', 'OEC & ICMPD', '2025-10-25', '3ef99d5d', 'draft', 7);

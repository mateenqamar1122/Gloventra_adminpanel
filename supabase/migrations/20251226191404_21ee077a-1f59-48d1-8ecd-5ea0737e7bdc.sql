-- Insert 5 business/e-commerce courses with valid UUIDs
INSERT INTO public.courses (id, instructor_id, title, short_description, description, thumbnail, category, level, price, original_price, duration, total_lectures, total_students, is_published, is_featured, language, tags, what_you_will_learn, requirements)
VALUES 
-- Course 1: E-commerce Fundamentals
('11111111-1111-1111-1111-111111111101', '99077e0c-c0aa-4c5d-ba60-e0ff1336ee03', 
'E-commerce Business Fundamentals', 
'Master the essentials of building and running a successful online business',
'This comprehensive course covers everything you need to know to start, run, and scale an e-commerce business. From choosing your niche to optimizing conversions, you''ll learn proven strategies used by successful online entrepreneurs.',
'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
'Business & Entrepreneurship', 'Beginner', 0, 99, '8 hours', 24, 1250, true, true, 'English',
ARRAY['e-commerce', 'business', 'entrepreneurship', 'online store'],
ARRAY['Set up a professional online store', 'Choose profitable products to sell', 'Create effective marketing strategies', 'Handle customer service excellence', 'Manage inventory and fulfillment'],
ARRAY['No prior experience required', 'Basic computer skills', 'Willingness to learn']),

-- Course 2: Digital Marketing Mastery
('11111111-1111-1111-1111-111111111102', '99077e0c-c0aa-4c5d-ba60-e0ff1336ee03',
'Digital Marketing for E-commerce',
'Learn proven digital marketing strategies to drive traffic and sales',
'Master the art of digital marketing specifically tailored for e-commerce businesses. This course covers SEO, social media marketing, email campaigns, paid advertising, and analytics to help you grow your online store.',
'https://images.unsplash.com/photo-1432888622747-4eb9a8962d83?w=800&h=600&fit=crop',
'Digital Marketing', 'Intermediate', 49, 149, '12 hours', 36, 890, true, true, 'English',
ARRAY['digital marketing', 'SEO', 'social media', 'advertising', 'e-commerce'],
ARRAY['Create high-converting ad campaigns', 'Master SEO for product pages', 'Build engaging social media presence', 'Design email marketing funnels', 'Analyze and optimize performance'],
ARRAY['Basic understanding of e-commerce', 'Active social media accounts', 'Budget for ad testing optional']),

-- Course 3: Business Strategy & Scaling
('11111111-1111-1111-1111-111111111103', '99077e0c-c0aa-4c5d-ba60-e0ff1336ee03',
'Scaling Your Online Business',
'Advanced strategies for growing and scaling your e-commerce venture',
'Take your e-commerce business to the next level with advanced scaling strategies. Learn about automation, team building, international expansion, and creating systems that allow your business to grow without you.',
'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
'Advanced Business', 'Advanced', 79, 199, '10 hours', 28, 650, true, false, 'English',
ARRAY['scaling', 'business growth', 'automation', 'leadership', 'strategy'],
ARRAY['Build automated business systems', 'Hire and manage remote teams', 'Expand to international markets', 'Create passive income streams', 'Develop exit strategies'],
ARRAY['Running e-commerce business', 'Monthly revenue of $5K+', 'Commitment to implementation']),

-- Course 4: Supply Chain & Logistics
('11111111-1111-1111-1111-111111111104', '99077e0c-c0aa-4c5d-ba60-e0ff1336ee03',
'Supply Chain Management & Sourcing',
'Optimize your supply chain for maximum efficiency and profit',
'Learn how to source products effectively, manage inventory, negotiate with suppliers, and create efficient logistics systems. This course covers everything from finding manufacturers to last-mile delivery optimization.',
'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
'Supply Chain & Logistics', 'Intermediate', 59, 129, '9 hours', 22, 480, true, false, 'English',
ARRAY['supply chain', 'logistics', 'sourcing', 'inventory', 'fulfillment'],
ARRAY['Find reliable product suppliers', 'Negotiate better pricing', 'Optimize inventory management', 'Set up efficient fulfillment', 'Reduce shipping costs'],
ARRAY['Basic e-commerce knowledge', 'Existing product ideas', 'Budget for samples']),

-- Course 5: Financial Management
('11111111-1111-1111-1111-111111111105', '99077e0c-c0aa-4c5d-ba60-e0ff1336ee03',
'E-commerce Financial Management',
'Master the financial side of running a profitable online business',
'Understand the numbers behind your e-commerce business. This course covers pricing strategies, profit margins, cash flow management, tax planning, and financial forecasting to ensure your business stays profitable.',
'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop',
'Business Finance', 'Intermediate', 39, 99, '7 hours', 18, 720, true, false, 'English',
ARRAY['finance', 'accounting', 'pricing', 'profit', 'cash flow'],
ARRAY['Create profitable pricing strategies', 'Manage cash flow effectively', 'Understand key financial metrics', 'Plan for taxes and compliance', 'Make data-driven decisions'],
ARRAY['Basic math skills', 'Spreadsheet knowledge helpful', 'Running or planning e-commerce store']);

-- Insert modules for Course 1
INSERT INTO public.course_modules (id, course_id, title, description, order_index)
VALUES 
('22222222-2222-2222-2222-222222221101', '11111111-1111-1111-1111-111111111101', 'Getting Started with E-commerce', 'Introduction to the e-commerce landscape', 0),
('22222222-2222-2222-2222-222222221102', '11111111-1111-1111-1111-111111111101', 'Setting Up Your Online Store', 'Platform selection and store setup', 1),
('22222222-2222-2222-2222-222222221103', '11111111-1111-1111-1111-111111111101', 'Product Selection & Sourcing', 'Finding winning products', 2),
('22222222-2222-2222-2222-222222221104', '11111111-1111-1111-1111-111111111101', 'Marketing Your Store', 'Basic marketing strategies', 3);

-- Insert modules for Course 2
INSERT INTO public.course_modules (id, course_id, title, description, order_index)
VALUES 
('22222222-2222-2222-2222-222222221201', '11111111-1111-1111-1111-111111111102', 'Digital Marketing Fundamentals', 'Understanding the digital landscape', 0),
('22222222-2222-2222-2222-222222221202', '11111111-1111-1111-1111-111111111102', 'SEO for E-commerce', 'Search engine optimization strategies', 1),
('22222222-2222-2222-2222-222222221203', '11111111-1111-1111-1111-111111111102', 'Social Media Marketing', 'Building your social presence', 2),
('22222222-2222-2222-2222-222222221204', '11111111-1111-1111-1111-111111111102', 'Paid Advertising', 'Running effective ad campaigns', 3);

-- Insert modules for Course 3
INSERT INTO public.course_modules (id, course_id, title, description, order_index)
VALUES 
('22222222-2222-2222-2222-222222221301', '11111111-1111-1111-1111-111111111103', 'Preparing for Scale', 'Building the foundation for growth', 0),
('22222222-2222-2222-2222-222222221302', '11111111-1111-1111-1111-111111111103', 'Automation & Systems', 'Creating efficient business processes', 1),
('22222222-2222-2222-2222-222222221303', '11111111-1111-1111-1111-111111111103', 'Team Building', 'Hiring and managing your team', 2);

-- Insert modules for Course 4
INSERT INTO public.course_modules (id, course_id, title, description, order_index)
VALUES 
('22222222-2222-2222-2222-222222221401', '11111111-1111-1111-1111-111111111104', 'Sourcing Fundamentals', 'Finding reliable suppliers', 0),
('22222222-2222-2222-2222-222222221402', '11111111-1111-1111-1111-111111111104', 'Inventory Management', 'Optimizing stock levels', 1),
('22222222-2222-2222-2222-222222221403', '11111111-1111-1111-1111-111111111104', 'Fulfillment & Shipping', 'Delivery optimization', 2);

-- Insert modules for Course 5
INSERT INTO public.course_modules (id, course_id, title, description, order_index)
VALUES 
('22222222-2222-2222-2222-222222221501', '11111111-1111-1111-1111-111111111105', 'E-commerce Financial Basics', 'Understanding your numbers', 0),
('22222222-2222-2222-2222-222222221502', '11111111-1111-1111-1111-111111111105', 'Pricing Strategies', 'Setting profitable prices', 1),
('22222222-2222-2222-2222-222222221503', '11111111-1111-1111-1111-111111111105', 'Cash Flow Management', 'Managing your money', 2);

-- Insert lessons for Course 1
INSERT INTO public.course_lessons (id, module_id, title, type, duration, order_index, is_preview, content_url)
VALUES 
('33333333-3333-3333-3333-333333331101', '22222222-2222-2222-2222-222222221101', 'Welcome to E-commerce', 'video', '10 min', 0, true, 'https://sample-videos.com/video1.mp4'),
('33333333-3333-3333-3333-333333331102', '22222222-2222-2222-2222-222222221101', 'E-commerce Business Models', 'video', '15 min', 1, false, 'https://sample-videos.com/video2.mp4'),
('33333333-3333-3333-3333-333333331103', '22222222-2222-2222-2222-222222221101', 'Choosing Your Niche', 'video', '20 min', 2, false, 'https://sample-videos.com/video3.mp4'),
('33333333-3333-3333-3333-333333331104', '22222222-2222-2222-2222-222222221101', 'Module 1 Quiz', 'quiz', '10 min', 3, false, NULL),
('33333333-3333-3333-3333-333333331105', '22222222-2222-2222-2222-222222221102', 'Platform Comparison', 'video', '25 min', 0, false, 'https://sample-videos.com/video4.mp4'),
('33333333-3333-3333-3333-333333331106', '22222222-2222-2222-2222-222222221102', 'Store Setup Walkthrough', 'video', '30 min', 1, false, 'https://sample-videos.com/video5.mp4'),
('33333333-3333-3333-3333-333333331107', '22222222-2222-2222-2222-222222221102', 'Design Best Practices', 'video', '20 min', 2, false, 'https://sample-videos.com/video6.mp4'),
('33333333-3333-3333-3333-333333331108', '22222222-2222-2222-2222-222222221102', 'Set Up Your Store Assignment', 'assignment', '60 min', 3, false, NULL),
('33333333-3333-3333-3333-333333331109', '22222222-2222-2222-2222-222222221103', 'Product Research Methods', 'video', '25 min', 0, false, 'https://sample-videos.com/video7.mp4'),
('33333333-3333-3333-3333-333333331110', '22222222-2222-2222-2222-222222221103', 'Finding Suppliers', 'video', '20 min', 1, false, 'https://sample-videos.com/video8.mp4'),
('33333333-3333-3333-3333-333333331111', '22222222-2222-2222-2222-222222221103', 'Product Listing Optimization', 'video', '18 min', 2, false, 'https://sample-videos.com/video9.mp4'),
('33333333-3333-3333-3333-333333331112', '22222222-2222-2222-2222-222222221104', 'Marketing Fundamentals', 'video', '22 min', 0, false, 'https://sample-videos.com/video10.mp4'),
('33333333-3333-3333-3333-333333331113', '22222222-2222-2222-2222-222222221104', 'Social Media Basics', 'video', '18 min', 1, false, 'https://sample-videos.com/video11.mp4'),
('33333333-3333-3333-3333-333333331114', '22222222-2222-2222-2222-222222221104', 'Email Marketing Introduction', 'video', '15 min', 2, false, 'https://sample-videos.com/video12.mp4'),
('33333333-3333-3333-3333-333333331115', '22222222-2222-2222-2222-222222221104', 'Final Course Quiz', 'quiz', '15 min', 3, false, NULL);

-- Insert lessons for Course 2
INSERT INTO public.course_lessons (id, module_id, title, type, duration, order_index, is_preview)
VALUES 
('33333333-3333-3333-3333-333333331201', '22222222-2222-2222-2222-222222221201', 'Digital Marketing Overview', 'video', '15 min', 0, true),
('33333333-3333-3333-3333-333333331202', '22222222-2222-2222-2222-222222221201', 'Customer Journey Mapping', 'video', '20 min', 1, false),
('33333333-3333-3333-3333-333333331203', '22222222-2222-2222-2222-222222221201', 'Marketing Channels Overview', 'video', '18 min', 2, false),
('33333333-3333-3333-3333-333333331204', '22222222-2222-2222-2222-222222221202', 'SEO Fundamentals', 'video', '25 min', 0, false),
('33333333-3333-3333-3333-333333331205', '22222222-2222-2222-2222-222222221202', 'Keyword Research', 'video', '22 min', 1, false),
('33333333-3333-3333-3333-333333331206', '22222222-2222-2222-2222-222222221202', 'On-Page SEO', 'video', '20 min', 2, false),
('33333333-3333-3333-3333-333333331207', '22222222-2222-2222-2222-222222221202', 'SEO Quiz', 'quiz', '10 min', 3, false),
('33333333-3333-3333-3333-333333331208', '22222222-2222-2222-2222-222222221203', 'Social Media Strategy', 'video', '20 min', 0, false),
('33333333-3333-3333-3333-333333331209', '22222222-2222-2222-2222-222222221203', 'Content Creation', 'video', '25 min', 1, false),
('33333333-3333-3333-3333-333333331210', '22222222-2222-2222-2222-222222221203', 'Social Media Campaign Assignment', 'assignment', '45 min', 2, false),
('33333333-3333-3333-3333-333333331211', '22222222-2222-2222-2222-222222221204', 'Facebook & Instagram Ads', 'video', '30 min', 0, false),
('33333333-3333-3333-3333-333333331212', '22222222-2222-2222-2222-222222221204', 'Google Ads Basics', 'video', '28 min', 1, false),
('33333333-3333-3333-3333-333333331213', '22222222-2222-2222-2222-222222221204', 'Ad Campaign Analysis', 'video', '22 min', 2, false);

-- Insert lessons for Course 3
INSERT INTO public.course_lessons (id, module_id, title, type, duration, order_index, is_preview)
VALUES 
('33333333-3333-3333-3333-333333331301', '22222222-2222-2222-2222-222222221301', 'Growth Mindset', 'video', '18 min', 0, true),
('33333333-3333-3333-3333-333333331302', '22222222-2222-2222-2222-222222221301', 'Identifying Bottlenecks', 'video', '22 min', 1, false),
('33333333-3333-3333-3333-333333331303', '22222222-2222-2222-2222-222222221302', 'Business Automation Tools', 'video', '25 min', 0, false),
('33333333-3333-3333-3333-333333331304', '22222222-2222-2222-2222-222222221302', 'Creating SOPs', 'video', '20 min', 1, false),
('33333333-3333-3333-3333-333333331305', '22222222-2222-2222-2222-222222221302', 'Automation Strategy Assignment', 'assignment', '60 min', 2, false),
('33333333-3333-3333-3333-333333331306', '22222222-2222-2222-2222-222222221303', 'Hiring Your First Employee', 'video', '22 min', 0, false),
('33333333-3333-3333-3333-333333331307', '22222222-2222-2222-2222-222222221303', 'Remote Team Management', 'video', '20 min', 1, false);

-- Insert lessons for Course 4
INSERT INTO public.course_lessons (id, module_id, title, type, duration, order_index, is_preview)
VALUES 
('33333333-3333-3333-3333-333333331401', '22222222-2222-2222-2222-222222221401', 'Finding Manufacturers', 'video', '25 min', 0, true),
('33333333-3333-3333-3333-333333331402', '22222222-2222-2222-2222-222222221401', 'Supplier Negotiation', 'video', '22 min', 1, false),
('33333333-3333-3333-3333-333333331403', '22222222-2222-2222-2222-222222221402', 'Inventory Planning', 'video', '20 min', 0, false),
('33333333-3333-3333-3333-333333331404', '22222222-2222-2222-2222-222222221402', 'Stock Management Systems', 'video', '18 min', 1, false),
('33333333-3333-3333-3333-333333331405', '22222222-2222-2222-2222-222222221403', 'Shipping Options', 'video', '22 min', 0, false),
('33333333-3333-3333-3333-333333331406', '22222222-2222-2222-2222-222222221403', 'Last Mile Delivery', 'video', '18 min', 1, false);

-- Insert lessons for Course 5
INSERT INTO public.course_lessons (id, module_id, title, type, duration, order_index, is_preview)
VALUES 
('33333333-3333-3333-3333-333333331501', '22222222-2222-2222-2222-222222221501', 'Understanding Your P&L', 'video', '20 min', 0, true),
('33333333-3333-3333-3333-333333331502', '22222222-2222-2222-2222-222222221501', 'Key E-commerce Metrics', 'video', '18 min', 1, false),
('33333333-3333-3333-3333-333333331503', '22222222-2222-2222-2222-222222221502', 'Cost-Based Pricing', 'video', '22 min', 0, false),
('33333333-3333-3333-3333-333333331504', '22222222-2222-2222-2222-222222221502', 'Competitive Pricing', 'video', '18 min', 1, false),
('33333333-3333-3333-3333-333333331505', '22222222-2222-2222-2222-222222221503', 'Cash Flow Basics', 'video', '20 min', 0, false),
('33333333-3333-3333-3333-333333331506', '22222222-2222-2222-2222-222222221503', 'Financial Forecasting', 'video', '22 min', 1, false);

-- Create quizzes
INSERT INTO public.quizzes (id, lesson_id, title, description, passing_score, time_limit_minutes, is_published)
VALUES 
('44444444-4444-4444-4444-444444441101', '33333333-3333-3333-3333-333333331104', 'E-commerce Basics Quiz', 'Test your knowledge of e-commerce fundamentals', 70, 15, true),
('44444444-4444-4444-4444-444444441102', '33333333-3333-3333-3333-333333331115', 'Final Assessment', 'Comprehensive course quiz', 80, 30, true),
('44444444-4444-4444-4444-444444441201', '33333333-3333-3333-3333-333333331207', 'SEO Knowledge Check', 'Test your SEO understanding', 70, 15, true);

-- Create assignments
INSERT INTO public.assignments (id, lesson_id, title, description, instructions, max_score, is_published)
VALUES 
('55555555-5555-5555-5555-555555551101', '33333333-3333-3333-3333-333333331108', 'Set Up Your Online Store', 'Create your first online store', 'Follow the steps in this module to set up your own online store. Submit screenshots showing your completed store setup.', 100, true),
('55555555-5555-5555-5555-555555551201', '33333333-3333-3333-3333-333333331210', 'Social Media Campaign', 'Create a social media marketing campaign', 'Design a complete social media campaign for a product of your choice. Include content calendar and example posts.', 100, true),
('55555555-5555-5555-5555-555555551301', '33333333-3333-3333-3333-333333331305', 'Automation Strategy', 'Build your business automation strategy', 'Identify 5 areas in your business that can be automated and create SOPs for each.', 100, true);

-- Create resources
INSERT INTO public.course_resources (id, course_id, title, description, resource_type, resource_url, order_index)
VALUES 
('66666666-6666-6666-6666-666666661101', '11111111-1111-1111-1111-111111111101', 'E-commerce Starter Guide', 'Complete PDF guide to starting your e-commerce business', 'pdf', 'https://example.com/ecommerce-guide.pdf', 0),
('66666666-6666-6666-6666-666666661102', '11111111-1111-1111-1111-111111111101', 'Product Research Template', 'Spreadsheet template for product research', 'file', 'https://example.com/product-template.xlsx', 1),
('66666666-6666-6666-6666-666666661201', '11111111-1111-1111-1111-111111111102', 'SEO Checklist', 'Complete SEO optimization checklist', 'pdf', 'https://example.com/seo-checklist.pdf', 0),
('66666666-6666-6666-6666-666666661202', '11111111-1111-1111-1111-111111111102', 'Social Media Calendar Template', 'Monthly content calendar template', 'file', 'https://example.com/social-calendar.xlsx', 1),
('66666666-6666-6666-6666-666666661301', '11111111-1111-1111-1111-111111111103', 'Business Scaling Playbook', 'Step-by-step scaling guide', 'pdf', 'https://example.com/scaling-playbook.pdf', 0);
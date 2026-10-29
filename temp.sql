
INSERT INTO service_subservices
    (id, service_id, parent_id, name, description)
VALUES
    ('body-polishing', 'body', NULL, 'Body Polishing',
     'A body care treatment designed to exfoliate the skin and leave it feeling smoother and refreshed.'),
    ('body-scrubs', 'body', NULL, 'Body Scrubs',
     'Exfoliating treatments that help remove surface buildup and leave the skin feeling soft.'),
    ('relaxing-treatments', 'body', NULL, 'Relaxing Treatments',
     'Relaxing body care experiences designed to help you unwind in a comfortable salon setting.'),
    ('body-care-packages', 'body', NULL, 'Body Care Packages',
     'Combine selected body care treatments into a package tailored to your preferences.'),
    ('personalized-consultation', 'body', NULL, 'Personalized Consultation',
     'Discuss your body care preferences with the salon team to explore suitable treatment options.'),

    ('herbal-body-polishing', 'body', 'body-polishing', 'Herbal Body Polishing',
     'A herbal-inspired polishing option to exfoliate and refresh the skin.'),
    ('tan-removal-polishing', 'body', 'body-polishing', 'Tan-Removal Body Polish',
     'A polishing treatment focused on improving the appearance of dull or uneven-looking skin.'),
    ('hydrating-body-polish', 'body', 'body-polishing', 'Hydrating Body Polish',
     'A body polish paired with hydrating care to leave skin feeling soft and conditioned.'),

    ('coffee-body-scrub', 'body', 'body-scrubs', 'Coffee Body Scrub',
     'A coffee-inspired exfoliating scrub for a refreshed skin feel.'),
    ('sugar-body-scrub', 'body', 'body-scrubs', 'Sugar Body Scrub',
     'A sugar-based exfoliating option designed to smooth the feel of the skin.'),
    ('gentle-body-exfoliation', 'body', 'body-scrubs', 'Gentle Body Exfoliation',
     'A gentler exfoliation option to discuss with the salon team based on your preferences.'),

    ('aromatherapy-relaxation', 'body', 'relaxing-treatments', 'Aromatherapy Relaxation',
     'A relaxation-focused body care experience featuring aromatic products where available.'),
    ('relaxing-body-massage', 'body', 'relaxing-treatments', 'Relaxing Body Massage',
     'A body massage option intended to provide a calming salon experience.'),
    ('foot-relaxation', 'body', 'relaxing-treatments', 'Foot Relaxation Treatment',
     'A relaxing care option focused on the feet.'),

    ('polishing-package', 'body', 'body-care-packages', 'Body Polishing Package',
     'A package centered around body polishing, with options confirmed during consultation.'),
    ('scrub-and-hydration-package', 'body', 'body-care-packages', 'Scrub & Hydration Package',
     'A combination of exfoliation and hydrating body care, subject to salon availability.'),
    ('complete-body-care-package', 'body', 'body-care-packages', 'Complete Body Care Package',
     'A selection of body care services arranged as a package according to your preferences.'),

    ('skin-type-consultation', 'body', 'personalized-consultation', 'Skin Type & Preference Consultation',
     'Discuss your skin preferences and sensitivities before selecting a body care treatment.'),
    ('treatment-selection', 'body', 'personalized-consultation', 'Treatment Selection',
     'Review available services and choose options with guidance from the salon team.'),
    ('package-consultation', 'body', 'personalized-consultation', 'Package Consultation',
     'Discuss suitable combinations of body care services and package availability.');

START TRANSACTION;

-- =====================================================
-- 1. UPDATE CATEGORY DESCRIPTIONS
-- =====================================================

UPDATE services
SET description = CASE id
    WHEN 'hair' THEN 'Hair Care means taking care of the hair to keep it clean, healthy-looking, and attractive. Women in Raipur who want expert hair care services like haircuts, hair colouring, and hair treatments visit the hair salon at Rita’s Beauty World.'
    WHEN 'makeup' THEN 'Makeup refers to substances and products applied to the face and body to enhance, highlight, or alter a person’s physical appearance. Women who want makeup done on their face, eyes, and lips for different occasions visit Rita’s Beauty World.'
    WHEN 'skin' THEN 'Skin care is the process of maintaining or improving the appearance and condition of the skin to keep it clean, healthy-looking, and attractive. Women in Raipur visit Rita’s Beauty World for services including D-Tan, facial masks, skin bleaching, face cleanup, facials, and body polishing.'
    WHEN 'removal' THEN 'Hair removal is the process of removing body hair using techniques such as waxing and threading. Rita’s Beauty World offers threading and waxing services for different facial and body areas.'
    WHEN 'nails' THEN 'Nail care includes trimming fingernails and toenails, manicuring or pedicuring natural nails, and performing artificial nail services to keep nails healthy and well-groomed. Women in Raipur visit Rita’s Beauty World for pedicures, manicures, gel polish, and nail extensions.'
    WHEN 'massage' THEN 'Massage is a form of manual therapy or mechanical technique that uses stretching and pressure on the body in a rhythmic flow to support wellness and relaxation. Rita’s Beauty World offers basic body massage, olive oil massage, cream body massage, half leg massage, full leg massage, and back massage.'
    ELSE description
END
WHERE id IN ('hair', 'makeup', 'skin', 'removal', 'nails', 'massage');


-- =====================================================
-- 2. UPDATE HAIR CARE DESCRIPTIONS
-- =====================================================

UPDATE service_subservices
SET description = CASE name

    WHEN 'Haircut' THEN
    'Haircut is the act or process of cutting, shaping, and styling the hair. Ladies in Raipur mainly get different types of haircuts from Rita’s Beauty World, including round, straight, U-cut, deep U-cut, front cut, style cut, and basic children haircut.'

    WHEN 'Round Haircut' THEN
    'A round cut haircut is a style cut designed to create a rounded, soft shape that follows the curve of the head. Women or girls with round faces may prefer this haircut because it prioritises verticality and angularity to create the illusion of length and structure. At Rita’s Beauty World, the hairstylist determines how rounded the silhouette should be and whether layers or face-framing sections are appropriate. The hairstylist divides the hair into manageable sections and cuts carefully to achieve the planned shape. Finally, the layers and lengths are checked to ensure they transition smoothly.'

    WHEN 'Straight Haircut' THEN
    'A straight haircut is a style cut in which hair is cut straight across with no layers to create a uniform length and crisp perimeter. Women or girls who want a sleek hair appearance without significant bends or waves can get this haircut at Rita’s Beauty World. The stylist confirms the desired length, overall look, and amount of layering; assesses hair texture, thickness, density, and natural growth patterns; divides the hair into manageable sections; cuts it to the agreed length; and checks the sides and back for uneven sections.'

    WHEN 'U-Cut' THEN
    'A U-Cut is a hair styling technique in which hair is trimmed into the shape of a soft U at the back. Women or girls who want longer layers in the middle section of their hair and a rounded, fuller-looking outline can get this haircut at Rita’s Beauty World. The service involves a consultation about the U shape, hair length, and layers; an assessment of hair density, texture, length, and natural fall; sectioning the hair; gradually trimming the back and sides to create a curved outline; and checking both sides to ensure the shape is balanced.'

    WHEN 'Deep U-Cut' THEN
    'A deep U-cut is a layered hairstyle with a pronounced U-shaped curve at the back. Women or girls who prefer a deeper, steeper curve at the bottom of their hair can get this haircut at Rita’s Beauty World. The stylist confirms the desired depth of the U-shape and hair length, evaluates hair length, density, texture, and natural fall, divides the hair into sections, and cuts the centre and sides to achieve a deeper U-shaped perimeter. Finally, the curve is checked from behind and both sides to ensure symmetry.'

    WHEN 'Front Cut' THEN
    'A front cut is a hairstyle in which shorter sections of hair around the face are gradually blended into the rest of the hair. Customers who want a hairstyle focused on framing the face and adding soft definition can get a front haircut at Rita’s Beauty World. The stylist discusses the preferred front length, amount of framing, and overall hairstyle; determines where the shortest front sections should end; separates and carefully cuts the front sections; and blends them with the remaining hair.'

    WHEN 'Style Haircut' THEN
    'A style haircut is a customised haircut designed to achieve a specific look based on personal preferences, facial features, hair texture, and current hairstyle trends. Women or girls who are unsure which hairstyle would suit them can consult the stylists at Rita’s Beauty World.'

    WHEN 'Basic Children Haircut' THEN
    'A basic children’s haircut keeps a child’s hair neat, comfortable, and easy to maintain. The stylist first asks the child’s parent or guardian about the preferred style, length, and specific requirements. The stylist then considers the hair texture, thickness, growth patterns, and tangles, trims the hair in manageable sections while considering the child’s movement and comfort, and checks the sides, back, and front for an even finish.'

    WHEN 'Hair Treatment' THEN
    'Hair treatment involves cosmetic and conditioning methods such as hair masks, anti-dandruff treatments, keratin treatments, hair spa, and deep conditioning to improve the overall condition of the hair and scalp. Females with damaged hair visit Rita’s Beauty World for treatments including anti-dandruff treatment, hair fall stop treatment, L’Oréal Hair Spa, Keratin Hair Spa, Shea Hair Therapy, SOS Hair Treatment, Enjoy Mask Hair Treatment, and Premium Hair Treatment (SK Professional).'

    WHEN 'Anti-Dandruff Hair Treatment' THEN
    'Anti-dandruff hair treatment is a non-invasive treatment used to address or help prevent dandruff. Females experiencing visible white or yellowish flakes, scalp itching, or irritation associated with excess oil, dry skin, or Malassezia overgrowth can consult Rita’s Beauty World for this service.'

    WHEN 'Hair Fall Stop Hair Treatment' THEN
    'Hair fall stop hair treatment is a hair-care service intended to address hair fall concerns. Women in Raipur who are dealing with hair fall can consult Rita’s Beauty World about this treatment.'

    WHEN 'L’Oréal Hair Spa' THEN
    'L’Oréal Hair Spa is a therapeutic, revitalising, and deep-conditioning scalp and hair treatment using L’Oréal products. Women who want a hair spa using L’Oréal products can get this service at Rita’s Beauty World.'

    WHEN 'Keratin Hair Spa' THEN
    'Keratin Hair Spa is a deep hair-care treatment that smooths hair cuticles, softens hair, and calms tired hair. Women who want to restore, nourish, and smooth their hair strands can get this service from the keratin treatment specialists at Rita’s Beauty World.'

    WHEN 'Shea Hair Therapy' THEN
    'Shea hair therapy is an intensive nourishing treatment that uses rich, creamy shea butter to treat, repair, and rejuvenate hair from roots to tips. It can help retain moisture and improve hair softness.'

    WHEN 'SOS Hair Treatment' THEN
    'SOS hair treatment is a bond-rescue treatment that can be used on brittle and porous hair to address internal cuticle damage. Women who want to rebuild, strengthen, and protect weakened or overworked hair can consult Rita’s Beauty World about this service.'

    WHEN 'Enjoy Mask Hair Treatment' THEN
    'Enjoy Mask Hair Treatment is a deep-conditioning treatment that enriches, revitalises, and smooths the hair. Women who want intensive conditioning for dry and unruly hair can get this service at Rita’s Beauty World.'

    WHEN 'Premium Hair Treatment (SK Professional)' THEN
    'Premium hair treatment (SK Professional) is a hair treatment service designed to improve the feel, appearance, manageability, and condition of the hair.'

    WHEN 'Hair Treatment Process' THEN
    'The hair treatment process at Rita’s Beauty World involves consultation, hair and scalp assessment, treatment selection, preparation, application, rinsing or finishing, and aftercare guidance. The stylist discusses the customer’s concerns, checks for dryness, frizz, breakage, chemical damage, and scalp concerns, recommends a suitable treatment, prepares the hair, applies the treatment carefully, completes the required finishing steps, and explains how to maintain the results.'

    WHEN 'Consultation' THEN
    'The hair stylist asks the customer about their hair concerns, hair-care routine, and desired results before recommending a suitable treatment.'

    WHEN 'Hair and Scalp Assessment' THEN
    'The stylist checks the hair and scalp for dryness, frizz, breakage, chemical damage, and visible scalp concerns.'

    WHEN 'Treatment Selection' THEN
    'The stylist explains which treatment is most suitable based on the hair’s current condition and the customer’s desired results.'

    WHEN 'Preparation' THEN
    'The hair is prepared according to the requirements of the selected treatment.'

    WHEN 'Application' THEN
    'The selected hair treatment is applied carefully according to the product instructions.'

    WHEN 'Rinsing or Finishing' THEN
    'The stylist completes the treatment with the required rinsing or finishing steps.'

    WHEN 'Aftercare Guidance' THEN
    'The stylist explains how to care for the hair and maintain the treatment results.'

    WHEN 'Head Massage' THEN
    'Head massage is a form of massage directed towards the scalp or head using circular massage strokes. Ladies who want to relieve stress, reduce tension, enhance sleep, and maintain healthy hair can get a head massage at Rita’s Beauty World. Options include normal oil head massage, normal oil head massage with steam, olive oil head massage, and Ayurvedic oil head massage.'

    WHEN 'Normal Oil Head Massage' THEN
    'Normal oil head massage is a therapeutic practice of massaging oil into the scalp and hair. Rita’s Beauty World offers this massage to women who want to relieve stress, tension headaches, or scalp tightness.'

    WHEN 'Normal Oil Head Massage with Steam' THEN
    'Normal oil head massage with steam combines an oil massage of the scalp and hair with hair steaming. Rita’s Beauty World offers this service to women seeking relaxation and a deeper scalp-care experience.'

    WHEN 'Olive Oil Head Massage' THEN
    'Olive oil head massage involves applying olive oil to the scalp to help moisturise and strengthen the hair. It is preferred by women who want to improve scalp circulation, reduce dryness, and minimise hair breakage.'

    WHEN 'Ayurvedic Oil Head Massage' THEN
    'Ayurvedic oil head massage uses herbalised oil as part of a traditional hair-care massage. Women who prefer Ayurvedic oil instead of regular oil can get this service at Rita’s Beauty World.'

    WHEN 'Hair Colouring' THEN
    'Hair colouring, often known as hair dyeing, involves dyeing or tinting hair by coating strands with colour. Women and girls visit Rita’s Beauty World for colouring techniques such as balayage, ombré, highlights, lowlights, babylights, and dip-dye to enhance the appearance of their hairstyles and cuts.'

    WHEN 'Root Touch-Up' THEN
    'Root touch-up is a hair-colouring method that targets new hair growth at the roots. Females who want to refresh the colour of newly grown hair can get this service at Rita’s Beauty World.'

    WHEN 'Global Hair Colour' THEN
    'Global hair colour is a professional colouring technique in which a single shade is applied across the entire head of hair. Women and girls who want colour applied throughout their hair can get this service at Rita’s Beauty World.'

    WHEN 'Per Streak Highlight' THEN
    'Per streak highlight is a hair-colouring technique in which highlights are applied to individual streaks or sections of hair rather than colouring the entire head. Women who want lighter-coloured strands can get this service at Rita’s Beauty World.'

    WHEN 'Global Highlight' THEN
    'Global highlight is a colouring technique in which selected hair strands are lightened or coloured differently from the base hair. Women who want added dimension, contrast, and brightness can get global highlights at Rita’s Beauty World.'

    WHEN 'Hair Colouring Process' THEN
    'The hair-colouring process at Rita’s Beauty World involves consultation, hair assessment, colour planning, strand and allergy testing as recommended for the product, colour application, processing and rinsing, and a final assessment. The stylist discusses the desired shade and technique, evaluates the hair and previous chemical treatments, selects an appropriate colour approach, performs recommended tests, applies the colour according to product instructions, allows it to develop for the specified time, rinses and finishes the hair, and explains colour maintenance.'

    WHEN 'Colour Planning' THEN
    'The stylist determines the appropriate colour technique and whether lightening is required.'

    WHEN 'Strand and Allergy Testing' THEN
    'The stylist performs the tests recommended for the selected colouring product and procedure.'

    WHEN 'Colour Application' THEN
    'The stylist applies the selected hair colour carefully, following the chosen technique and manufacturer’s instructions.'

    WHEN 'Processing and Rinsing' THEN
    'The colour is allowed to develop for the specified time before the hair is rinsed and finished appropriately.'

    WHEN 'Final Assessment' THEN
    'The stylist checks the final colour result and explains how the customer can maintain it.'

    WHEN 'Hair Keratin Treatment' THEN
    'Hair keratin treatment is a chemical hair-smoothing service that helps smooth hair cuticles by infusing hair with protein and heat. Women with frizzy, curly, thick, coarse, or damaged hair can consult Rita’s Beauty World for this treatment. The process involves consultation, hair assessment, formulation selection, preparation, application, processing, and heat styling.'

    WHEN 'Hair Straightening' THEN
    'Hair straightening, also known as chemical straightening or relaxing, involves restructuring hair for a long-lasting straighter appearance. The stylist discusses whether the customer wants completely straight hair or reduced frizz, assesses texture, thickness, breakage, colouring, bleaching, and previous chemical treatments, selects a suitable method, applies the required formulation, follows the specified processing time and technique, and explains maintenance and future root-touch-up requirements.'

    WHEN 'Hair Smoothening' THEN
    'Hair smoothening is a chemical-based, semi-permanent salon treatment that focuses on sealing and filling gaps in damaged hair cuticles. It is intended to relax the hair structure and improve shine. The stylist checks for dryness, breakage, and texture, explains the procedure, prepares the hair, applies the treatment, completes the required processing, rinsing, and heat-styling steps where applicable, and explains how to maintain the results.'

    WHEN 'Hair Rebonding' THEN
    'Hair rebonding is a chemical straightening treatment that changes the hair’s natural texture to create a smooth and straight style. The stylist evaluates texture, strength, breakage, and previous colouring, bleaching, or chemical treatments to determine whether the hair can tolerate the process. The appropriate straightening formulation is then applied and the hair is carefully reshaped, followed by the required neutralising steps and final treatment.'

    WHEN 'Hairdo' THEN
    'A hairdo is a hairstyle in which hair is cut and arranged, shaped, pinned, braided, curled, or otherwise styled to achieve a particular look. Women in Raipur can visit Rita’s Beauty World for a hairstyle coordinated with their dress or the occasion they are attending.'

    ELSE description
END
WHERE service_id = 'hair';


-- =====================================================
-- 3. UPDATE MAKEUP DESCRIPTIONS
-- =====================================================

UPDATE service_subservices
SET description = CASE name

    WHEN 'Makeup Occasions' THEN
    'Makeup artists at Rita’s Beauty World provide makeup services for daily wear, social events, pre-wedding events, and the wedding day. The makeup look is planned according to the occasion and customer preferences.'

    WHEN 'Makeup Types' THEN
    'Rita’s Beauty World offers basic or natural makeup, party makeup, bridal makeup, engagement makeup, reception makeup, HD makeup, and airbrush makeup according to the customer’s occasion and preferred look.'

    WHEN 'Daily Wear' THEN
    'Makeup for everyday activities and a neat, natural-looking appearance.'

    WHEN 'Social Events' THEN
    'Makeup styled for parties, celebrations, and other social gatherings.'

    WHEN 'Pre-Wedding Events' THEN
    'Makeup for pre-wedding celebrations and functions.'

    WHEN 'The Wedding Day' THEN
    'Makeup for the wedding day, planned around the outfit, occasion, and preferred bridal look.'

    WHEN 'Makeup Process' THEN
    'The makeup process at Rita’s Beauty World involves consultation, skin assessment, skin cleansing and moisturising, base and concealer application, eye and facial makeup, blending, and a final look check. Rita Singh, the certified makeup artist and owner, consults the customer about the occasion, outfit, preferred look, coverage, and reference photographs. A makeup artist is assigned to assess the skin, prepare it, apply the selected products, and check the final look in suitable lighting.'

    WHEN 'Consultation with Rita Singh' THEN
    'Rita Singh, the owner of Rita’s Beauty World and a certified makeup artist, consults the customer to understand the occasion, outfit, preferred look, coverage, and any reference photographs.'

    WHEN 'Artist Assignment and Skin Assessment' THEN
    'A makeup artist is assigned and assesses the customer’s skin type, sensitivity, dryness, oiliness, and visible skin concerns.'

    WHEN 'Skin Cleansing and Moisturising' THEN
    'The makeup artist cleanses and moisturises the skin appropriately before applying makeup.'

    WHEN 'Base and Concealer' THEN
    'Suitable base products and concealer are applied to create the coverage and finish selected by the customer.'

    WHEN 'Eye, Brow, Cheek and Lip Makeup' THEN
    'The makeup artist applies eye makeup, brow products, blush, contour, highlighter, lip colour, and other selected products according to the customer’s preferred look.'

    WHEN 'Blending and Final Check' THEN
    'The makeup artist blends the products evenly and checks the makeup in suitable lighting. The artist confirms whether the customer is comfortable with the look or would like any changes.'

    WHEN 'Basic or Natural Makeup' THEN
    'Basic or natural makeup is a subtle makeup look designed to enhance natural features.'

    WHEN 'Party Makeup' THEN
    'Party makeup is styled for parties and special social occasions.'

    WHEN 'Bridal Makeup' THEN
    'Bridal makeup is designed around the wedding outfit, event, and customer preferences.'

    WHEN 'Engagement Makeup' THEN
    'Engagement makeup is styled for an engagement ceremony and its outfit and setting.'

    WHEN 'Reception Makeup' THEN
    'Reception makeup is designed for a wedding reception look.'

    WHEN 'HD Makeup' THEN
    'HD makeup is a makeup style using products and application techniques intended to create a refined finish.'

    WHEN 'Airbrush Makeup' THEN
    'Airbrush makeup is applied using an airbrush technique to create an even-looking finish.'

    ELSE description
END
WHERE service_id = 'makeup';


-- =====================================================
-- 4. UPDATE SKIN CARE DESCRIPTIONS
-- =====================================================

UPDATE service_subservices
SET description = CASE name

    WHEN 'D-Tan' THEN
    'D-Tan is a skin-care practice involving a brightening and de-tanning treatment intended to remove the appearance of tanned skin and surface cells. Women who want to improve the appearance of sun-darkened skin can get this service at Rita’s Beauty World. The beauticians ask about sun exposure, skin sensitivity, allergies, current skincare products, recent waxing or facial treatments, and the customer’s concerns. They gently cleanse the skin, apply suitable D-Tan products such as O3+ or VLCC according to product instructions, remove the product, moisturise the skin, and recommend sun protection and aftercare.'

    WHEN 'Facial Mask' THEN
    'A facial mask is a creamy or thick paste mask applied to the face to support hydration and improve the appearance of the skin. Rita’s Beauty World offers peel-off brightening and whitening masks, rubber masks, rose peel masks, gold sheet masks, and collagen sheet masks. The beautician assesses skin type, condition, and treatment goals, cleanses the skin, applies the selected mask with clean hands or a sanitised applicator according to product instructions while avoiding the eyes and lips, removes the mask, and moisturises the skin.'

    WHEN 'Skin Bleaching' THEN
    'Skin bleaching, also called skin lightening, is a service intended to lighten the appearance of skin tone. Rita’s Beauty World provides bleaching services for the face, back, hands, legs, arms, and full body. The staff ask about previous reactions, allergies, and skin type before applying suitable products such as O3+ or Oxy Life. They avoid sunburned, cut, broken, or irritated skin, remove the product as instructed, and moisturise the skin.'

    WHEN 'Face Cleanup' THEN
    'Face cleanup is a skin-care treatment that involves cleansing, exfoliating, and giving steam to the face where suitable. Women in Raipur visit Rita’s Beauty World to help clear clogged pores, smooth rough skin, and refresh the appearance of their face. The beauticians identify the customer’s skin type and concerns, cleanse the skin, gently exfoliate, use steam if suitable, extract clogged pores if needed, apply a suitable mask if selected, and moisturise the skin.'

    WHEN 'Facial' THEN
    'A facial is a non-invasive skin treatment involving deep cleansing, exfoliation, and moisturising to care for the skin of the face. Rita’s Beauty World offers a range of facial services, including Aroma, Vitamin C, O3+, Ozone, hydrating, brightening, anti-ageing, bridal, and Hydra machine facial options. The beauticians assess the customer’s skin, cleanse, exfoliate, use steam and extraction when appropriate, perform a facial massage, apply an optional mask, and moisturise the skin.'

    WHEN 'Body Polishing' THEN
    'Body polishing is a skin-softening treatment that removes dead skin cells, supports skin renewal, and moisturises the skin. Rita’s Beauty World offers underarm lightening, back polishing, hand polishing, 24K gold body polishing, chocolate body polishing, and kiwi body polishing. The staff first understand the customer’s goals and skin type, ensure that the treatment room, towels, and equipment are clean, and perform the selected treatment on the chosen body area.'

    WHEN 'D-Tan Treatment Process' THEN
    'The beauticians ask about sun exposure, skin sensitivity, allergies, current skincare products, recent treatments, and the customer’s concerns. They gently cleanse the tanned skin, apply suitable D-Tan products such as O3+ or VLCC according to product instructions, remove the product, apply a gentle moisturiser, and recommend sun protection and aftercare.'

    WHEN 'Facial Mask Process' THEN
    'The beautician assesses the customer’s skin type, skin condition, and treatment goals to recommend a suitable mask. The skin is cleansed, and the selected mask is applied with clean hands or a sanitised applicator according to the manufacturer’s instructions, avoiding the eye and lip areas. Finally, the mask is rinsed or removed and the skin is moisturised.'

    WHEN 'Facial Process' THEN
    'Facials at Rita’s Beauty World involve seven steps: assessing the customer’s skin type, cleansing the skin, exfoliation, steam and extraction when appropriate, facial massage, applying a face mask if the customer opts for one, and moisturising the skin.'

    WHEN 'Threading (Epilation)' THEN
    'Threading is a method of hair removal that uses a twisted cotton thread to remove fine facial hair from areas such as the eyebrows, lips, chin, sides, forehead, and full face.'

    WHEN 'Peel-Off Brightening & Whitening Mask' THEN
    'A peel-off facial mask selected to support a brighter-looking skin appearance.'

    WHEN 'Rubber Mask' THEN
    'A rubber-style facial mask selected according to the customer’s skin type and treatment goals.'

    WHEN 'Rose Peel Mask' THEN
    'A rose-based peel mask used as part of a facial mask service.'

    WHEN 'Gold Sheet Mask' THEN
    'A sheet mask with a gold-themed formulation used as part of a skincare service.'

    WHEN 'Collagen Sheet Mask' THEN
    'A collagen sheet mask used as part of a facial skin-care treatment.'

    WHEN 'Face Bleach (Oxy)' THEN
    'A face bleaching service using an Oxy product.'

    WHEN 'Face Bleach (Skin Code)' THEN
    'A face bleaching service using Skin Code products.'

    WHEN 'Front & Back Bleach' THEN
    'A bleaching service for the front and back areas of the body.'

    WHEN 'Half Back Bleach' THEN
    'A bleaching service for the selected half-back area.'

    WHEN 'Full Back Bleach' THEN
    'A bleaching service for the full back area.'

    WHEN 'Oxy Life Bleach' THEN
    'A bleaching service using Oxy Life products.'

    WHEN 'Full Hand Bleach' THEN
    'A bleaching service for both full hands.'

    WHEN 'Full Leg Bleach' THEN
    'A bleaching service for the full legs.'

    WHEN 'Half Leg Bleach' THEN
    'A bleaching service for the selected half-leg area.'

    WHEN 'Full Body Bleach' THEN
    'A bleaching service for the selected full-body areas.'

    WHEN 'Underarm Lightening' THEN
    'A body-polishing and skin-care service focused on the underarm area.'

    WHEN 'Back Polishing' THEN
    'A body-polishing service for the back.'

    WHEN 'Hand Polishing' THEN
    'A body-polishing service for the hands.'

    WHEN '24K Gold Body Polishing' THEN
    'A body-polishing service using a 24K gold-themed treatment.'

    WHEN 'Chocolate Body Polishing' THEN
    'A chocolate-themed body-polishing service.'

    WHEN 'Kiwi Body Polishing' THEN
    'A kiwi-themed body-polishing service.'

    ELSE description
END
WHERE service_id = 'skin';


-- =====================================================
-- 5. UPDATE HAIR REMOVAL DESCRIPTIONS
-- =====================================================

UPDATE service_subservices
SET description = CASE name

    WHEN 'Threading (Epilation)' THEN
    'Threading (epilation) is a method of hair removal that uses a twisted cotton thread to remove fine facial hair from eyebrows, lips, chin, sides, forehead, and the full face. The beautician first understands the customer’s preferences regarding eyebrow shape or the areas where threading is required. The area is cleaned, and a clean thread is used with proper hand hygiene and controlled movements to remove hair from the root while minimising unnecessary pulling. Finally, the beautician checks for missed hairs and applies soothing aftercare if needed.'

    WHEN 'Waxing' THEN
    'Waxing is the process of removing hair from the root using depilatory wax. The customer confirms the body parts to be waxed. The beauticians prepare the skin and ensure the wax is at a safe temperature before applying it. Wax is applied in controlled sections and removed with controlled movements to reduce discomfort. Finally, they check for missed patches, remove residual wax appropriately, and provide suitable aftercare.'

    WHEN 'Eyebrow Threading' THEN
    'Threading to shape and remove unwanted eyebrow hair according to the customer’s preferred eyebrow shape.'

    WHEN 'Upper Lip Threading' THEN
    'Threading to remove unwanted hair from the upper lip.'

    WHEN 'Lower Lip Threading' THEN
    'Threading to remove unwanted hair from the lower lip.'

    WHEN 'Chin Threading' THEN
    'Threading to remove unwanted hair from the chin.'

    WHEN 'Sides Threading' THEN
    'Threading to remove unwanted facial hair from the sides of the face.'

    WHEN 'Forehead Threading' THEN
    'Threading to remove unwanted forehead hair.'

    WHEN 'Full Face Threading' THEN
    'Threading to remove unwanted hair from the selected areas of the full face.'

    WHEN 'Full Body Wax' THEN
    'Waxing service for the selected full-body areas.'

    WHEN 'Half Leg Wax' THEN
    'Waxing service for the selected half-leg area.'

    WHEN 'Full Leg Wax' THEN
    'Waxing service for the full legs.'

    WHEN 'Full Hand Wax' THEN
    'Waxing service for both full hands.'

    WHEN 'Underarm Wax' THEN
    'Waxing service for the underarm area.'

    WHEN 'Full Back & Stomach Wax' THEN
    'Waxing service for the back and stomach areas.'

    WHEN 'Full Face Wax' THEN
    'Waxing service for selected areas of the full face.'

    WHEN 'Upper Lip Wax' THEN
    'Waxing service for the upper lip.'

    WHEN 'Chin Wax' THEN
    'Waxing service for the chin.'

    WHEN 'Side Face Wax' THEN
    'Waxing service for the sides of the face.'

    WHEN 'V-Wax' THEN
    'Waxing service for the V area.'

    WHEN 'Hip Wax' THEN
    'Waxing service for the hip area.'

    ELSE description
END
WHERE service_id = 'removal';


-- =====================================================
-- 6. UPDATE NAIL CARE DESCRIPTIONS
-- =====================================================

UPDATE service_subservices
SET description = CASE name

    WHEN 'Pedicure' THEN
    'Pedicure is a cosmetic beauty treatment for the feet and toenails. It involves nail care and polishing, exfoliating dead skin, softening hard skin, and improving the appearance of the feet. Rita’s Beauty World offers normal pedicure, D-Tan pedicure, bubble pedicure, Vedic Valley D-Tan pedicure, Aroma pedicure, and Heel Softener Kit pedicure for dry and cracked heels. The staff check for rough skin, cracked heels, nail concerns, cuts, or signs of infection, then clean and soften the feet, trim and shape toenails, remove dead surface skin, smooth thickened skin carefully, massage the feet, and apply moisturiser.'

    WHEN 'Manicure' THEN
    'Manicure is a cosmetic beauty treatment for the hands and fingernails. It involves cutting and filing nails, cleaning hands, and removing dry skin and cuticles to improve their appearance. Rita’s Beauty World offers normal manicure, deluxe manicure, bubble manicure, Vedic Valley D-Tan manicure, and Aroma manicure. The service includes a hand and nail assessment, trimming and shaping nails, cleansing hands, gently tidying cuticles, removing dead surface skin, and applying moisturiser. Nail polish, gel polish, or nail art can be added if the customer opts for it.'

    WHEN 'Mani-Pedi' THEN
    'Mani-Pedi is a cosmetic beauty treatment that combines a manicure and pedicure during a single visit. Rita’s Beauty World offers normal manicure and pedicure, Tan Goo, Ultra Bright, 24K Gold luxury kit, Chocolate, Clear Tan, and Ice Cream luxury mani-pedi services.'

    WHEN 'Nail Polish' THEN
    'Nail polish is a coloured, thick liquid painted on fingernails or toenails to decorate them. Rita’s Beauty World offers normal nail polish, basic gel polish, designer gel polish, chrome gel polish, and poly gel extension. The nail experts clean the nails and remove old polish, shape the nails, clean and dry the nail surface, apply a suitable base coat, and apply thin, even coats for a consistent finish. Finally, they check for smudges, uneven coverage, and polish on the surrounding skin.'

    WHEN 'Cut and File' THEN
    'Cut and File means trimming nail length and shaping the free edge with a file. Women visit Rita’s Beauty World to smooth and shape their fingernails and help prevent snagging or splitting. The beauticians assess the nail length and shape, confirm how short the customer wants the nails, carefully trim them, smooth the free edge, and check the final shape to ensure there are no sharp edges.'

    WHEN 'Nail Extension' THEN
    'Nail extensions are artificial enhancements added to natural nails to make them look longer or increase their length. Women and girls in Raipur visit Rita’s Beauty World for nail extensions with gel polish. Available options include acrylic extensions, gel extensions, press-on extensions, full-cover extensions, and nail tips with overlays. The staff consult customers about their preferred length, shape, design, and lifestyle, assess the nails, prepare the nail surface, apply the selected extension, refine its length and shape, and add the preferred colour or design.'

    WHEN 'Normal Pedicure' THEN
    'A standard pedicure involving foot and toenail grooming.'

    WHEN 'D-Tan Pedicure' THEN
    'A pedicure incorporating a D-Tan treatment.'

    WHEN 'Bubble Pedicure' THEN
    'A bubble-style pedicure service.'

    WHEN 'Vedic Valley D-Tan Pedicure' THEN
    'A D-Tan pedicure using Vedic Valley products.'

    WHEN 'Aroma Pedicure' THEN
    'A pedicure using aromatherapy products.'

    WHEN 'Heel Softener Kit (Dry & Cracked Heels) Pedicure' THEN
    'A pedicure using a heel softener kit for dry and cracked heels.'

    WHEN 'Normal Manicure' THEN
    'A standard manicure involving hand and nail grooming.'

    WHEN 'Deluxe Manicure' THEN
    'A deluxe manicure service for hand and nail care.'

    WHEN 'Bubble Manicure' THEN
    'A bubble-style manicure service.'

    WHEN 'Vedic Valley D-Tan Manicure' THEN
    'A D-Tan manicure using Vedic Valley products.'

    WHEN 'Aroma Manicure' THEN
    'A manicure using aromatherapy products.'

    WHEN 'Normal Manicure & Pedicure' THEN
    'A combined standard manicure and pedicure.'

    WHEN 'Tan Goo Manicure & Pedicure' THEN
    'A combined manicure and pedicure using the Tan Goo treatment.'

    WHEN 'Ultra Bright Manicure & Pedicure' THEN
    'A combined manicure and pedicure using an Ultra Bright treatment.'

    WHEN '24K Gold Manicure & Pedicure (Luxury Kit)' THEN
    'A combined manicure and pedicure using a 24K gold luxury kit.'

    WHEN 'Chocolate Manicure & Pedicure' THEN
    'A combined manicure and pedicure using a chocolate-themed treatment.'

    WHEN 'Clear Tan Manicure & Pedicure' THEN
    'A combined manicure and pedicure using the Clear Tan treatment.'

    WHEN 'Ice Cream Manicure & Pedicure (Luxury)' THEN
    'A luxury combined manicure and pedicure using an ice-cream-themed treatment.'

    WHEN 'Normal Nail Polish' THEN
    'A regular nail polish application.'

    WHEN 'Basic Gel Polish' THEN
    'A basic gel polish application.'

    WHEN 'Designer Gel Polish' THEN
    'A designer gel polish application.'

    WHEN 'Chrome Gel Polish' THEN
    'A gel polish application with a chrome finish.'

    WHEN 'Poly Gel Extension' THEN
    'A poly gel nail extension service.'

    WHEN 'Acrylic Nail Extension' THEN
    'Nail extensions created using acrylic products.'

    WHEN 'Gel Nail Extension' THEN
    'Nail extensions created using gel products.'

    WHEN 'Press-On Nail Extension' THEN
    'Artificial press-on nails applied to create the desired nail length and look.'

    WHEN 'Full-Cover Nail Extension' THEN
    'Full-cover artificial nail extensions.'

    WHEN 'Nail Tips with Overlay' THEN
    'Nail tips applied with an overlay to create the selected length and finish.'

    ELSE description
END
WHERE service_id = 'nails';


-- =====================================================
-- 7. UPDATE MASSAGE DESCRIPTIONS
-- =====================================================

UPDATE service_subservices
SET description = CASE name

    WHEN 'Massage Process' THEN
    'The massage process at Rita’s Beauty World involves five main steps. First, massage therapists ask about the customer’s goals, pressure preference, areas of discomfort, and relevant health concerns. The customer is then taken to an appropriate, clean, and private area for the massage. The therapist discusses the pressure level, uses suitable movements and the agreed pressure for the selected massage, adjusts the pressure if requested, and continues the massage according to the customer’s comfort.'

    WHEN 'Basic Body Massage' THEN
    'A body massage using suitable movements and agreed pressure to support relaxation and general wellness.'

    WHEN 'Olive Oil Massage' THEN
    'A body massage using olive oil.'

    WHEN 'Cream Body Massage' THEN
    'A body massage using massage cream.'

    WHEN 'Half Leg Massage' THEN
    'A massage focused on the selected half-leg area.'

    WHEN 'Full Leg Massage' THEN
    'A massage focused on the full legs.'

    WHEN 'Back Massage' THEN
    'A massage focused on the back area.'

    ELSE description
END
WHERE service_id = 'massage';


-- =====================================================
-- 8. COMMIT ALL UPDATES
-- =====================================================

COMMIT;
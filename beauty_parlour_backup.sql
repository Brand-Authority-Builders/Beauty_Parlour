-- MySQL dump 10.13  Distrib 26.7.0, for macos26.6 (arm64)
--
-- Host: localhost    Database: beauty_parlour
-- ------------------------------------------------------
-- Server version	9.4.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `beauty_parlour`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `beauty_parlour` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `beauty_parlour`;

--
-- Table structure for table `faqs`
--

DROP TABLE IF EXISTS `faqs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `faqs` (
  `page` varchar(20) NOT NULL,
  `description` text NOT NULL,
  `categories` json NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`page`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `faqs`
--

LOCK TABLES `faqs` WRITE;
/*!40000 ALTER TABLE `faqs` DISABLE KEYS */;
INSERT INTO `faqs` VALUES ('facial','Learn more about our facial treatments, skincare services, and appointments.','[{\"id\": \"general\", \"faqs\": [{\"answer\": \"Our team can discuss your skin type, concerns, and goals to help you select a suitable facial treatment.\", \"question\": \"How do I choose the right facial?\"}], \"label\": \"General\"}, {\"id\": \"services\", \"faqs\": [{\"answer\": \"Contact our team for the current facial menu and recommendations based on your skincare needs.\", \"question\": \"Which facial treatments are available?\"}], \"label\": \"Services\"}, {\"id\": \"booking\", \"faqs\": [{\"answer\": \"Treatment times vary by facial. Confirm the expected duration when booking.\", \"question\": \"How long should I allow for a facial appointment?\"}], \"label\": \"Booking & Payment\"}, {\"id\": \"policies\", \"faqs\": [{\"answer\": \"Yes. Tell your beauty professional about allergies, sensitivities, or current skincare treatments before your appointment.\", \"question\": \"Should I mention skin sensitivities before a facial?\"}], \"label\": \"Policies\"}]','2026-10-16 10:26:37','2026-10-16 10:26:37'),('hair','Explore answers about haircuts, styling, treatments, and hair appointments.','[{\"id\": \"general\", \"faqs\": [{\"answer\": \"Our team can discuss your hair type, preferred style, and maintenance needs before your service.\", \"question\": \"Can I get advice before choosing a hairstyle?\"}], \"label\": \"General\"}, {\"id\": \"services\", \"faqs\": [{\"answer\": \"Ask our team about current hair spa, conditioning, styling, smoothing, and coloring options.\", \"question\": \"Do you offer hair spa and hair treatments?\"}], \"label\": \"Services\"}, {\"id\": \"booking\", \"faqs\": [{\"answer\": \"Booking ahead is recommended for longer treatments and busy periods.\", \"question\": \"Should I book a hair appointment in advance?\"}], \"label\": \"Booking & Payment\"}, {\"id\": \"policies\", \"faqs\": [{\"answer\": \"Yes. Tell your stylist about previous coloring, chemical treatments, allergies, and other relevant hair concerns.\", \"question\": \"Should I mention previous hair treatments?\"}], \"label\": \"Policies\"}]','2026-10-16 10:26:37','2026-10-16 10:26:37'),('home','Find answers to common questions about our beauty services, salon experience, and bookings.','[{\"id\": \"general\", \"faqs\": [{\"answer\": \"Rita’s Beauty World aims to welcome clients from 10:00 AM to 8:00 PM, Monday to Sunday. Please contact us to confirm current operating hours and holiday availability.\", \"question\": \"What are your salon’s operating hours?\"}, {\"answer\": \"Booking in advance is recommended, especially for bridal makeup, special occasions, and weekend appointments.\", \"question\": \"Do I need to book an appointment in advance?\"}], \"label\": \"General\"}, {\"id\": \"services\", \"faqs\": [{\"answer\": \"Our service categories include hair care, makeup, skincare, hair removal, nail care, bridal services, and body treatments.\", \"question\": \"What beauty services do you offer?\"}], \"label\": \"Services\"}, {\"id\": \"booking\", \"faqs\": [{\"answer\": \"Contact the salon through its available booking channels and share your preferred service, date, and time.\", \"question\": \"How can I book an appointment?\"}], \"label\": \"Booking & Payment\"}, {\"id\": \"policies\", \"faqs\": [{\"answer\": \"Please confirm the applicable cancellation terms with the salon when making your appointment.\", \"question\": \"What is your cancellation policy?\"}], \"label\": \"Policies\"}]','2026-10-16 10:26:37','2026-10-16 10:26:37'),('makeup','Get answers about makeup services, event looks, bridal makeup, and bookings.','[{\"id\": \"general\", \"faqs\": [{\"answer\": \"Contact our team to discuss makeup options for weddings, parties, celebrations, and other events.\", \"question\": \"Do you offer makeup for special occasions?\"}], \"label\": \"General\"}, {\"id\": \"services\", \"faqs\": [{\"answer\": \"Yes. Share your preferred look, event details, and requirements with our team.\", \"question\": \"Can I discuss my preferred makeup look before booking?\"}], \"label\": \"Services\"}, {\"id\": \"booking\", \"faqs\": [{\"answer\": \"Enquire as early as possible, especially during wedding season, to check availability.\", \"question\": \"How early should I book bridal makeup?\"}], \"label\": \"Booking & Payment\"}, {\"id\": \"policies\", \"faqs\": [{\"answer\": \"Contact the salon to confirm whether a trial is available for your selected makeup service.\", \"question\": \"Can I request a makeup trial?\"}], \"label\": \"Policies\"}]','2026-10-16 10:26:37','2026-10-16 10:26:37');
/*!40000 ALTER TABLE `faqs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `heroes`
--

DROP TABLE IF EXISTS `heroes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `heroes` (
  `page` varchar(20) NOT NULL,
  `headingLines` json NOT NULL,
  `description` json NOT NULL,
  `imageUrl` varchar(1000) NOT NULL,
  `rating` varchar(20) NOT NULL,
  `reviewCount` varchar(20) NOT NULL,
  `reviewerInitials` json NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`page`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `heroes`
--

LOCK TABLES `heroes` WRITE;
/*!40000 ALTER TABLE `heroes` DISABLE KEYS */;
INSERT INTO `heroes` VALUES ('facial','[\"Best Facial\", \"and Skin Care in Raipur\"]','[\"Explore facial and skincare services in Raipur, including cleansing facials, skin pampering treatments, and personalised beauty care.\", \"Discover a relaxing salon experience focused on your skincare preferences, comfort, and beauty routine.\", \"Compare available facial treatments and find a skincare service that fits your needs and helps you feel refreshed.\"]','/images/facial-hero.jpg','4.9','551','[\"A\", \"P\", \"S\"]','2026-10-16 09:19:36','2026-10-16 09:19:36'),('hair','[\"Best Hair Salon\", \"in Raipur\"]','[\"Discover professional hair salon services in Raipur, from stylish haircuts and hair colouring to nourishing hair spa treatments and complete hair transformations.\", \"Explore hair care options designed to suit your style, preferences, and everyday needs, with attention to comfort and professional service.\", \"Find inspiration for your next look and discover hair services for everyday grooming, special occasions, and a fresh new style.\"]','https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=2400&q=90','4.9','551','[\"A\", \"P\", \"S\"]','2026-10-16 09:19:36','2026-10-16 09:19:36'),('home','[\"Beauty Parlour\", \"and Salon in Raipur\"]','[\"Discover beauty services tailored to your style.\", \"Enjoy professional care from our experienced team.\", \"Visit us for a relaxing salon experience.\"]','https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2400&q=90','4.9','551','[\"A\", \"P\", \"S\"]','2026-10-16 09:28:38','2026-10-16 09:28:38'),('makeup','[\"Professional Makeup\", \"Artist in Raipur\"]','[\"Discover makeup services in Raipur for bridal celebrations, parties, special events, and other memorable occasions.\", \"Explore makeup styles and professional beauty services to find a look that matches your preferences and the occasion.\", \"Whether you prefer a natural finish or a glamorous makeover, discover makeup options for your next special event.\"]','https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=2400&q=90','4.9','551','[\"A\", \"P\", \"S\"]','2026-10-16 09:19:36','2026-10-16 09:19:36');
/*!40000 ALTER TABLE `heroes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reviews` (
  `id` tinyint NOT NULL,
  `heading` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `googleReviews` json NOT NULL,
  `videoReviews` json NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reviews`
--

LOCK TABLES `reviews` WRITE;
/*!40000 ALTER TABLE `reviews` DISABLE KEYS */;
INSERT INTO `reviews` VALUES (1,'Rita\'s Beauty World Reviews','Discover why Rita\'s Beauty World is one of the most loved beauty parlours and salons in Raipur. Real experiences, happy clients, and beautiful transformations.','[{\"name\": \"Priya S.\", \"text\": \"Rita\'s Beauty World is my go-to salon in Raipur! The staff is professional, friendly, and skilled. I loved my hair spa and facial. The results were amazing, and the salon was clean and relaxing.\", \"rating\": 5, \"initials\": \"PS\"}, {\"name\": \"Ankita N.\", \"text\": \"I visited Rita\'s Beauty World for a bridal makeup trial and was blown away! They understood exactly what I wanted and made me feel beautiful. My makeup lasted all day, and I received so many compliments.\", \"rating\": 5, \"initials\": \"AN\"}, {\"name\": \"Ritika K.\", \"text\": \"One of my favourite beauty parlours in Raipur! From haircuts to nail art, the service is excellent. The ambience is relaxing, and the team is welcoming. I always leave feeling refreshed and satisfied.\", \"rating\": 5, \"initials\": \"RK\"}]','[{\"name\": \"Riya S.\", \"text\": \"My bridal makeup experience was wonderful. The team listened to my preferences and made me feel confident and comfortable on my special day.\", \"rating\": 5, \"initials\": \"RS\"}, {\"name\": \"Tanvi D.\", \"text\": \"The hair styling was exactly what I wanted. The staff were friendly and attentive, making the whole appointment enjoyable.\", \"rating\": 5, \"initials\": \"TD\"}, {\"name\": \"Pooja K.\", \"text\": \"I had a relaxing facial and loved the care and attention throughout my visit. I would definitely recommend the experience.\", \"rating\": 5, \"initials\": \"PK\"}, {\"name\": \"Sneha M.\", \"text\": \"The salon team was so welcoming, and my hair treatment left my hair feeling soft and healthy. I had a lovely experience from start to finish.\", \"rating\": 5, \"initials\": \"SM\"}, {\"name\": \"Divya G.\", \"text\": \"I loved my party makeup look! The makeup artist understood my style perfectly, and the final result looked beautiful in photos.\", \"rating\": 5, \"initials\": \"DG\"}]','2026-10-16 10:00:20','2026-10-16 10:00:20');
/*!40000 ALTER TABLE `reviews` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `salon_highlights`
--

DROP TABLE IF EXISTS `salon_highlights`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `salon_highlights` (
  `id` tinyint NOT NULL,
  `headingFirstLine` varchar(255) NOT NULL,
  `headingSecondLine` varchar(255) NOT NULL,
  `tagline` text NOT NULL,
  `description` text NOT NULL,
  `team` json NOT NULL,
  `statistics` json NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `salon_highlights`
--

LOCK TABLES `salon_highlights` WRITE;
/*!40000 ALTER TABLE `salon_highlights` DISABLE KEYS */;
INSERT INTO `salon_highlights` VALUES (1,'Best Beauty Parlour and','Salon Near Me in Raipur','The best beauty parlour and salon near you in Raipur is Rita\'s Beauty World.','At Rita\'s Beauty World, we believe beauty is all about confidence and self-care. Our expert team offers a wide range of premium beauty and salon services using high-quality products and the latest techniques. From bridal makeovers to skincare treatments, we aim to make every client feel beautiful, refreshed, and pampered.','[{\"name\": \"Rita Sahu\", \"role\": \"Founder & Owner\", \"image\": \"https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=85\", \"passion\": \"Passionate About Client Satisfaction\", \"specialty\": \"Expert in Bridal & Skin Treatments\", \"experience\": \"15+ Years Experience\"}, {\"name\": \"Neha Verma\", \"role\": \"Senior Makeup Artist\", \"image\": \"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85\", \"passion\": \"Creating Beautiful Makeovers\", \"specialty\": \"Bridal & Party Makeup\", \"experience\": \"8+ Years Experience\"}]','[{\"icon\": \"UserRound\", \"label\": \"Happy Clients\", \"value\": \"25,000+\", \"description\": \"Sample milestone representing clients served by the salon.\"}, {\"icon\": \"Star\", \"label\": \"Google Rating\", \"value\": \"4.9/5\", \"description\": \"Illustrative rating; verify the current rating before publishing.\"}]','2026-10-16 10:18:38','2026-10-16 10:18:38');
/*!40000 ALTER TABLE `salon_highlights` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `services`
--

DROP TABLE IF EXISTS `services`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `services` (
  `id` varchar(50) NOT NULL,
  `page` json NOT NULL,
  `name` varchar(150) NOT NULL,
  `icon` varchar(50) NOT NULL,
  `title` varchar(200) NOT NULL,
  `description` text NOT NULL,
  `items` json NOT NULL,
  `image` varchar(1000) NOT NULL,
  `alt` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `services`
--

LOCK TABLES `services` WRITE;
/*!40000 ALTER TABLE `services` DISABLE KEYS */;
INSERT INTO `services` VALUES ('body','[\"home\"]','Body Treatments','Gem','Body Treatments','Take time for yourself with relaxing body care experiences. Explore personalized treatments designed to complement your beauty routine and help you unwind.','[\"Body Polishing\", \"Body Scrubs\", \"Relaxing Treatments\", \"Body Care Packages\", \"Personalized Consultation\"]','https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1100&q=85','Relaxing spa treatment room','2026-10-16 08:25:14','2026-10-16 08:25:14'),('bridal','[\"home\", \"makeup\"]','Bridal Services','Heart','Bridal Services','Make your special day memorable with bridal beauty services tailored to your vision. Plan your preferred makeup, hairstyle, and beauty preparations with our team.','[\"Bridal Makeup\", \"Bridal Hairstyling\", \"Engagement Makeup\", \"Pre-Bridal Packages\", \"Bridal Beauty Consultation\"]','https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1100&q=85','Professional beauty and bridal preparation','2026-10-16 08:25:14','2026-10-16 08:25:14'),('hair','[\"home\"]','Hair Care','Scissors','Hair Care','From nourishing treatments to stylish cuts and advanced hair therapies, our hair care services are tailored to your hair type and needs. We use quality products to help maintain healthy, shiny, beautiful hair.','[\"Haircut & Styling\", \"Hair Spa & Conditioning\", \"Keratin & Smoothening\", \"Hair Coloring & Highlights\", \"Scalp Treatments\"]','https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1100&q=85','Professional salon interior and hair styling station','2026-10-16 08:25:14','2026-10-16 08:32:58'),('makeup','[\"home\", \"makeup\"]','Makeup','Sparkles','Makeup Services','Enhance your natural beauty with professional makeup tailored to your style and occasion. From subtle everyday looks to glamorous celebrations, our makeup services help you feel confident.','[\"Party Makeup\", \"Engagement Makeup\", \"Professional Makeup\", \"Eye Makeup\", \"Makeup Consultation\"]','https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1100&q=85','Beauty and makeup portrait','2026-10-16 08:25:14','2026-10-16 08:25:14'),('nails','[\"home\"]','Nail Care','Hand','Nail Care','Treat yourself to beautifully groomed nails with our nail care services. Choose a simple, polished finish or express your personality with a creative nail design.','[\"Classic Manicure\", \"Pedicure\", \"Nail Art\", \"Nail Shaping\", \"Nail Care Treatments\"]','https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1100&q=85','Professional manicure and nail care','2026-10-16 08:25:14','2026-10-16 08:25:14'),('removal','[\"home\"]','Hair Removal','Waves','Hair Removal','Enjoy personalized hair removal services in a comfortable salon environment. Our team focuses on careful application, cleanliness, and your comfort throughout the appointment.','[\"Threading\", \"Eyebrow Shaping\", \"Waxing Services\", \"Upper Lip Threading\", \"Full Body Waxing\"]','https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1100&q=85','Professional beauty care','2026-10-16 08:25:14','2026-10-16 08:25:14'),('skin','[\"home\", \"facial\"]','Skin care','Flower2','Skin Care','Give your skin the attention it deserves with relaxing facials and personalized skincare services. Our treatments are selected according to your preferences and skincare goals.','[\"Classic Facial\", \"Hydrating Facial\", \"Clean-up & Exfoliation\", \"Face Masks\", \"Skincare Consultation\"]','https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1100&q=85','Relaxing professional facial treatment','2026-10-16 08:25:14','2026-10-16 08:25:14');
/*!40000 ALTER TABLE `services` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `why_choose_us`
--

DROP TABLE IF EXISTS `why_choose_us`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `why_choose_us` (
  `page` varchar(20) NOT NULL,
  `heading` varchar(500) NOT NULL,
  `description` text NOT NULL,
  `defaultImage` varchar(1000) NOT NULL,
  `defaultAlt` varchar(255) NOT NULL,
  `defaultVisualTitle` varchar(255) NOT NULL,
  `defaultVisualDescription` text NOT NULL,
  `reasons` json NOT NULL,
  `benefits` json NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`page`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `why_choose_us`
--

LOCK TABLES `why_choose_us` WRITE;
/*!40000 ALTER TABLE `why_choose_us` DISABLE KEYS */;
INSERT INTO `why_choose_us` VALUES ('facial','Why Choose Rita\'s Beauty World for Facial Services?','Give your skin thoughtful care with facial services tailored to your preferences, a relaxing salon experience, and products selected to complement your skincare routine.','https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=90','Relaxing facial treatment','Healthy-Looking, Radiant Skin','Discover facial care designed around your skincare needs.','[{\"alt\": \"Professional facial treatment\", \"icon\": \"UsersRound\", \"image\": \"https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Skincare Professionals\", \"description\": \"Our team helps you explore facial services based on your preferences and skincare goals.\", \"visualTitle\": \"Expert Facial Care\", \"visualDescription\": \"Personalized attention for your facial care experience.\"}, {\"alt\": \"Skincare products\", \"icon\": \"PackageCheck\", \"image\": \"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Quality Skincare Products\", \"description\": \"We focus on quality skincare products that complement the facial services you choose.\", \"visualTitle\": \"Thoughtful Skincare\", \"visualDescription\": \"Products selected to complement your skincare routine.\"}, {\"alt\": \"Facial skincare treatment\", \"icon\": \"Sparkles\", \"image\": \"https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Facials for Different Needs\", \"description\": \"Explore available facial services and discuss which options best suit your preferences and skin goals.\", \"visualTitle\": \"Care for Your Skin\", \"visualDescription\": \"Explore facial options tailored to your skincare preferences.\"}, {\"alt\": \"Personalized beauty care\", \"icon\": \"UserRound\", \"image\": \"https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Personalized Attention\", \"description\": \"We take time to understand your preferences so you can choose a facial service that suits your needs.\", \"visualTitle\": \"Your Skin, Your Needs\", \"visualDescription\": \"A facial experience shaped around your preferences.\"}, {\"alt\": \"Relaxing spa environment\", \"icon\": \"ShieldCheck\", \"image\": \"https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Clean and Relaxing Environment\", \"description\": \"We emphasize clean treatment spaces and careful tool handling to support a comfortable visit.\", \"visualTitle\": \"Relax and Unwind\", \"visualDescription\": \"Enjoy a welcoming space with attention to cleanliness.\"}, {\"alt\": \"Contemporary facial treatment\", \"icon\": \"Clock\", \"image\": \"https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Contemporary Facial Treatments\", \"description\": \"Explore available facial treatments and discuss suitable options with our team.\", \"visualTitle\": \"A Fresh Approach to Skincare\", \"visualDescription\": \"Discover facial services that suit your preferences.\"}, {\"alt\": \"Skincare products and essentials\", \"icon\": \"Heart\", \"image\": \"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Options for Your Budget\", \"description\": \"Discuss available facial services and pricing so you can make an informed choice.\", \"visualTitle\": \"Skincare Within Reach\", \"visualDescription\": \"Explore available options for your needs and budget.\"}, {\"alt\": \"Relaxing wellness environment\", \"icon\": \"ThumbsUp\", \"image\": \"https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Your Comfort Matters\", \"description\": \"We value your feedback and work to make your facial appointment a comfortable and positive experience.\", \"visualTitle\": \"Feel Cared For\", \"visualDescription\": \"Your comfort and feedback are important to us.\"}]','[{\"icon\": \"Gem\", \"label\": \"Skincare\\nProfessionals\"}, {\"icon\": \"Leaf\", \"label\": \"Quality Skincare\\nProducts\"}, {\"icon\": \"ShieldCheck\", \"label\": \"Clean & Safe\\nEnvironment\"}, {\"icon\": \"Heart\", \"label\": \"Personalized\\nFacial Care\"}]','2026-10-16 09:34:14','2026-10-16 09:34:14'),('hair','Why Choose Rita\'s Beauty World for Hair Services?','Give your hair the care it deserves with personalized hair services, professional styling, quality products, and techniques tailored to your look.','https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=90','Professional hair salon interior','Beautiful Hair, Beautiful You','Discover hair care and styling tailored to your individual look.','[{\"alt\": \"Professional hair salon\", \"icon\": \"UsersRound\", \"image\": \"https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Experienced Hair Professionals\", \"description\": \"Our team helps you explore haircuts, styling, and treatments suited to your preferences and hair goals.\", \"visualTitle\": \"Expert Hair Care\", \"visualDescription\": \"Personalized hair services from experienced professionals.\"}, {\"alt\": \"Hair styling and beauty products\", \"icon\": \"PackageCheck\", \"image\": \"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Quality Hair Care Products\", \"description\": \"We focus on quality products selected to complement your hair care and styling services.\", \"visualTitle\": \"Quality Hair Care\", \"visualDescription\": \"Products chosen to complement your hair care routine.\"}, {\"alt\": \"Contemporary hair styling\", \"icon\": \"Sparkles\", \"image\": \"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Styles for Every Occasion\", \"description\": \"Explore everyday hairstyles, special occasion styling, and contemporary looks that suit your personal style.\", \"visualTitle\": \"Find Your Signature Style\", \"visualDescription\": \"Explore looks for everyday wear and special occasions.\"}, {\"alt\": \"Beauty professional\", \"icon\": \"UserRound\", \"image\": \"https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Personalized Hair Solutions\", \"description\": \"Every client\'s hair is different. We help you choose services according to your preferences and hair goals.\", \"visualTitle\": \"Care Tailored to You\", \"visualDescription\": \"Hair services selected around your individual needs.\"}, {\"alt\": \"Clean hair salon interior\", \"icon\": \"ShieldCheck\", \"image\": \"https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Clean and Comfortable Salon\", \"description\": \"We emphasize a clean workspace and careful handling of salon tools for a comfortable salon experience.\", \"visualTitle\": \"Comfort Comes First\", \"visualDescription\": \"Enjoy a welcoming environment with attention to cleanliness.\"}, {\"alt\": \"Modern hair styling\", \"icon\": \"Clock\", \"image\": \"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Modern Hair Trends\", \"description\": \"Discover contemporary haircuts and styling ideas with guidance to help you find a look that suits you.\", \"visualTitle\": \"Stay in Style\", \"visualDescription\": \"Explore contemporary hairstyles and styling techniques.\"}, {\"alt\": \"Hair salon experience\", \"icon\": \"Heart\", \"image\": \"https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Options for Different Budgets\", \"description\": \"Explore available hair services and discuss the options that best match your preferences and budget.\", \"visualTitle\": \"Hair Care Within Reach\", \"visualDescription\": \"Find services that fit your hair goals and budget.\"}, {\"alt\": \"Beauty professional providing a salon service\", \"icon\": \"ThumbsUp\", \"image\": \"https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Your Satisfaction Matters\", \"description\": \"We value your feedback and aim to provide a positive, comfortable experience during every hair appointment.\", \"visualTitle\": \"Your Experience Matters\", \"visualDescription\": \"We welcome your feedback and value your comfort.\"}]','[{\"icon\": \"Gem\", \"label\": \"Expert Hair\\nProfessionals\"}, {\"icon\": \"Leaf\", \"label\": \"Quality Hair\\nCare Products\"}, {\"icon\": \"ShieldCheck\", \"label\": \"Clean & Safe\\nEnvironment\"}, {\"icon\": \"Heart\", \"label\": \"Personalized\\nCare\"}]','2026-10-16 09:45:45','2026-10-16 09:45:45'),('home','Why customers get beauty services from Rita\'s Beauty World in Raipur?','At Rita\'s Beauty World, we focus on delivering confidence, care and outstanding results. Our clients choose us because we combine expert hands, premium products and a relaxing experience — giving you salon-quality beauty and wellness right here in Raipur.','https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=90','Elegant beauty salon interior','Your Beauty, Our Passion','Discover your beauty with us.','[{\"alt\": \"Professional makeup artist working on a beauty look\", \"icon\": \"UsersRound\", \"image\": \"https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Expert & Experienced Team\", \"description\": \"Our skilled beauty professionals bring years of experience and the latest techniques to give you safe, stunning and long-lasting results.\", \"visualTitle\": \"Expert Beauty Professionals\", \"visualDescription\": \"Experienced hands, professional techniques, and personalized beauty care.\"}, {\"alt\": \"Beauty products and skincare essentials\", \"icon\": \"PackageCheck\", \"image\": \"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Premium Quality Products\", \"description\": \"We select quality beauty and skincare products to complement your treatments. Our team helps you choose suitable services based on your preferences and needs.\", \"visualTitle\": \"Premium Beauty Products\", \"visualDescription\": \"Quality products chosen to complement your beauty and skincare routine.\"}, {\"alt\": \"Modern beauty salon interior\", \"icon\": \"Sparkles\", \"image\": \"https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Wide Range of Services\", \"description\": \"From hair styling and skincare to bridal makeup and nail care, explore a variety of beauty services in one convenient location.\", \"visualTitle\": \"Beauty, All in One Place\", \"visualDescription\": \"Explore hair, skin, bridal, nail, and other beauty services.\"}, {\"alt\": \"Personalized beauty care\", \"icon\": \"UserRound\", \"image\": \"https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Personalized Care\", \"description\": \"Every client has different preferences. We take the time to understand your goals and recommend a beauty experience tailored to you.\", \"visualTitle\": \"Care Made for You\", \"visualDescription\": \"Beauty experiences tailored to your preferences and individual needs.\"}, {\"alt\": \"Clean and relaxing spa environment\", \"icon\": \"ShieldCheck\", \"image\": \"https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Hygienic & Safe Environment\", \"description\": \"We emphasize clean workspaces, careful tool handling, and hygienic salon practices to help you feel comfortable throughout your visit.\", \"visualTitle\": \"Your Comfort Matters\", \"visualDescription\": \"A comfortable salon experience with attention to cleanliness and care.\"}, {\"alt\": \"Contemporary beauty styling\", \"icon\": \"Clock\", \"image\": \"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Latest Techniques & Trends\", \"description\": \"Discover contemporary hairstyles, makeup looks, and beauty treatments, with recommendations based on your individual style.\", \"visualTitle\": \"Modern Beauty Techniques\", \"visualDescription\": \"Discover contemporary styles and beauty treatments for your look.\"}, {\"alt\": \"Relaxing facial treatment\", \"icon\": \"Heart\", \"image\": \"https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Affordable Luxury\", \"description\": \"Explore beauty services for different needs and budgets. Our team can help you understand the available options before your appointment.\", \"visualTitle\": \"Luxury Within Reach\", \"visualDescription\": \"Explore services and options that suit your beauty needs and budget.\"}, {\"alt\": \"Beauty and wellness experience\", \"icon\": \"ThumbsUp\", \"image\": \"https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1400&q=90\", \"title\": \"100% Customer Satisfaction\", \"description\": \"Your comfort and experience matter to us. We welcome your feedback and work to make every salon visit a positive one.\", \"visualTitle\": \"Your Happiness Comes First\", \"visualDescription\": \"Your comfort, feedback, and experience matter to us.\"}]','[{\"icon\": \"Gem\", \"label\": \"Expert &\\nExperienced Team\"}, {\"icon\": \"Leaf\", \"label\": \"Premium\\nQuality Products\"}, {\"icon\": \"ShieldCheck\", \"label\": \"Hygienic &\\nSafe Environment\"}, {\"icon\": \"Heart\", \"label\": \"100% Customer\\nSatisfaction\"}]','2026-10-16 09:34:14','2026-10-16 09:34:14'),('makeup','Why Choose Rita\'s Beauty World for Makeup Services?','Explore makeup services for celebrations, special occasions, and bridal looks, with personalized recommendations and attention to your preferred style.','https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1400&q=90','Professional makeup artist','Your Look, Your Moment','Discover makeup styles that complement your occasion and personality.','[{\"alt\": \"Makeup artist and beauty styling\", \"icon\": \"UsersRound\", \"image\": \"https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Experienced Makeup Artists\", \"description\": \"Our team helps you explore makeup looks suited to your preferences, occasion, and personal style.\", \"visualTitle\": \"Professional Makeup Artistry\", \"visualDescription\": \"Personalized makeup looks for your special moments.\"}, {\"alt\": \"Beauty and makeup products\", \"icon\": \"PackageCheck\", \"image\": \"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Quality Makeup Products\", \"description\": \"We focus on quality products to complement your chosen makeup style and the service you book.\", \"visualTitle\": \"Beauty Product Selection\", \"visualDescription\": \"Products chosen to complement your makeup experience.\"}, {\"alt\": \"Beauty styling\", \"icon\": \"Sparkles\", \"image\": \"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Looks for Every Occasion\", \"description\": \"Explore makeup styles for celebrations, parties, events, and bridal occasions.\", \"visualTitle\": \"Makeup for Your Moment\", \"visualDescription\": \"Explore looks for celebrations and special occasions.\"}, {\"alt\": \"Personalized beauty styling\", \"icon\": \"UserRound\", \"image\": \"https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1400&q=90\", \"title\": \"A Look Tailored to You\", \"description\": \"We consider your preferences and the occasion to help you choose a makeup look that feels right for you.\", \"visualTitle\": \"Your Style, Your Way\", \"visualDescription\": \"Makeup choices guided by your individual preferences.\"}, {\"alt\": \"Beauty salon interior\", \"icon\": \"ShieldCheck\", \"image\": \"https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Clean and Comfortable Setup\", \"description\": \"We emphasize clean workspaces and careful handling of makeup tools for a comfortable appointment.\", \"visualTitle\": \"Comfortable Beauty Experience\", \"visualDescription\": \"Enjoy a welcoming environment with attention to cleanliness.\"}, {\"alt\": \"Contemporary makeup styling\", \"icon\": \"Clock\", \"image\": \"https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Contemporary Makeup Trends\", \"description\": \"Explore contemporary makeup ideas and discuss a look that complements your personal style and occasion.\", \"visualTitle\": \"Discover Your Look\", \"visualDescription\": \"Explore current styles while keeping your own preferences in mind.\"}, {\"alt\": \"Makeup products\", \"icon\": \"Heart\", \"image\": \"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Options for Different Budgets\", \"description\": \"Discuss available makeup services and pricing to find an option that suits your occasion and budget.\", \"visualTitle\": \"Makeup Within Reach\", \"visualDescription\": \"Explore services that match your preferences and budget.\"}, {\"alt\": \"Beauty and makeup experience\", \"icon\": \"ThumbsUp\", \"image\": \"https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1400&q=90\", \"title\": \"Your Special Day Matters\", \"description\": \"We value your feedback and aim to make your makeup appointment a positive and comfortable experience.\", \"visualTitle\": \"Feel Confident in Your Look\", \"visualDescription\": \"Your comfort and satisfaction matter throughout your appointment.\"}]','[{\"icon\": \"Gem\", \"label\": \"Makeup\\nProfessionals\"}, {\"icon\": \"Leaf\", \"label\": \"Quality Makeup\\nProducts\"}, {\"icon\": \"ShieldCheck\", \"label\": \"Clean & Safe\\nEnvironment\"}, {\"icon\": \"Heart\", \"label\": \"Personalized\\nLooks\"}]','2026-10-16 09:34:14','2026-10-16 09:34:14');
/*!40000 ALTER TABLE `why_choose_us` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'beauty_parlour'
--

--
-- Dumping routines for database 'beauty_parlour'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-10-19 14:40:47

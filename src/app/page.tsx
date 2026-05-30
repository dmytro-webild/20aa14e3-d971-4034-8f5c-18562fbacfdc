"use client";

import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MediaAbout from '@/components/sections/about/MediaAbout';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { ThemeProvider } from '@/providers/themeProvider/ThemeProvider';

export default function WillaAnnaMariaPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="fluid"
      cardStyle="subtle-shadow"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Willa Anna Maria"
          navItems={[
            { name: "Home", id: "#home" },
            { name: "About", id: "#about" },
            { name: "Features", id: "#features" },
            { name: "Rooms", id: "#rooms" },
            { name: "Reviews", id: "#testimonials" },
            { name: "FAQ", id: "#faq" },
            { name: "Contact", id: "#contact" }
          ]}
          button={{
            text: "Book Now",            href: "#contact"
          }}
        />
      </div>
      <div id="home" data-section="home">
        <HeroCarouselLogo
          logoText="Willa Anna Maria"
          description="Your tranquil escape for unforgettable holidays and restful moments in the heart of Nałęczów. Experience comfort, peace, and natural beauty."
          buttons={[
            { text: "Check Availability", href: "#contact" },
            { text: "Explore Rooms", href: "#rooms" }
          ]}
          slides={[
            { imageSrc: "http://img.b2bpic.net/free-photo/neoclassical-pavilion-parc-del-laberint-de-horta_1398-2204.jpg", imageAlt: "Exterior view of Willa Anna Maria" },
            { imageSrc: "http://img.b2bpic.net/free-photo/honeymoon-bed_74190-3695.jpg", imageAlt: "Comfortable room interior at Willa Anna Maria" },
            { imageSrc: "http://img.b2bpic.net/free-photo/table-with-chairs-beach_1137-147.jpg", imageAlt: "Private patio with amazing view" },
            { imageSrc: "http://img.b2bpic.net/free-photo/umbrella-pool-chair_74190-1601.jpg", imageAlt: "Lush garden area of the Willa" },
            { imageSrc: "http://img.b2bpic.net/free-photo/empty-professional-psychotherapy-office-with-modern-couch-furniture_482257-124895.jpg", imageAlt: "Cozy living area inside Willa Anna Maria" },
            { imageSrc: "http://img.b2bpic.net/free-photo/small-pond-surrounded-by-mountains-greenery-blue-cloudy-sky-perfect-wallpapers_181624-43659.jpg", imageAlt: "Scenic view of the Nałęczów surroundings" }
          ]}
          showDimOverlay={true}
        />
      </div>
      <div id="about" data-section="about">
        <MediaAbout
          title="A Cozy Retreat in Nałęczów"
          description="Willa Anna Maria offers a perfect blend of comfort and tranquility, nestled in the picturesque village of Bochotnica near Nałęczów. With 4.5/5 stars and positive reviews, it's an ideal spot for a quiet, relaxing, and cozy getaway. Enjoy charming surroundings, excellent service, and a memorable stay in our welcoming guesthouse."
          imageSrc="http://img.b2bpic.net/free-photo/front-view-architectural-building-city_23-2148798627.jpg"
          imageAlt="Willa Anna Maria charming hotel exterior"
          useInvertedBackground={false}
          tag="Our Story"
          buttons={[
            { text: "Discover More", href: "#features" }
          ]}
        />
      </div>
      <div id="features" data-section="features">
        <FeatureCardNineteen
          title="Experience Unmatched Comfort & Serenity"
          description="At Willa Anna Maria, every detail is crafted to ensure a relaxing and enjoyable stay. From private patios with stunning views to fully equipped rooms, we provide everything you need for a perfect escape."
          features={[
            { tag: "Exclusive", title: "Private Patio with View", subtitle: "Enjoy breathtaking scenery", description: "Each room offers a private patio, perfect for enjoying your morning coffee or unwinding with an amazing view of the surrounding nature.", imageSrc: "http://img.b2bpic.net/free-photo/indoor-design-luxury-resort_23-2150497251.jpg", imageAlt: "Private patio with a view" },
            { tag: "Convenience", title: "Equipped Kitchenettes", subtitle: "Home away from home", description: "Our rooms include convenient kitchenettes, allowing you the flexibility to prepare your own meals during your stay.", imageSrc: "http://img.b2bpic.net/free-photo/family-kitchen_1157-18643.jpg", imageAlt: "Modern kitchenette in a hotel room" },
            { tag: "Relaxation", title: "Cozy & Comfortable Rooms", subtitle: "Your personal sanctuary", description: "Drift into restful sleep in our cozy and comfortable rooms, designed to be your peaceful sanctuary during your holiday.", imageSrc: "http://img.b2bpic.net/free-photo/white-towel-bed-decoration-bedroom-interior_1339-7130.jpg", imageAlt: "Cozy hotel room with comfortable bed" },
            { tag: "Picturesque", title: "Relaxing Views", subtitle: "Unwind in natural beauty", description: "Wake up to stunning vistas and serene landscapes right from your window, offering a truly relaxing experience.", imageSrc: "http://img.b2bpic.net/free-photo/wooden-table-background-cityscape_1153-3807.jpg", imageAlt: "Relaxing view from a room window" }
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>
      <div id="rooms" data-section="rooms">
        <ProductCardTwo
          title="Our Comfortable Rooms"
          description="Discover a variety of inviting rooms at Willa Anna Maria, each designed to provide a restful and enjoyable stay. Choose the perfect option for your next holiday or short break."
          products={[
            { id: "standard-double", brand: "Classic Comfort", name: "Standard Double Room", price: "PLN 212/night", rating: 4.5, reviewCount: "29 reviews", imageSrc: "http://img.b2bpic.net/free-photo/mother-daughter-using-digital-tablet-bedroom_1170-2783.jpg", imageAlt: "Standard Double Room" },
            { id: "deluxe-double", brand: "Enhanced Stay", name: "Deluxe Double Room", price: "PLN 299/night", rating: 4.7, reviewCount: "25 reviews", imageSrc: "http://img.b2bpic.net/free-photo/white-bed-lamp-hotel-business_1203-4933.jpg", imageAlt: "Deluxe Double Room" },
            { id: "family-suite", brand: "Spacious Living", name: "Family Suite", price: "PLN 450/night", rating: 4.8, reviewCount: "18 reviews", imageSrc: "http://img.b2bpic.net/free-photo/happy-couple-embracing-while-wearing-bathrobes-lying-down-bed-hotel-room_637285-7652.jpg", imageAlt: "Family Suite" },
            { id: "room-balcony", brand: "View & Fresh Air", name: "Room with Balcony", price: "PLN 320/night", rating: 4.6, reviewCount: "22 reviews", imageSrc: "http://img.b2bpic.net/free-photo/luxury-outdoor-seat-sky_1150-10819.jpg", imageAlt: "Room with Balcony" },
            { id: "family-room", brand: "Group Friendly", name: "Comfort Family Room", price: "PLN 380/night", rating: 4.7, reviewCount: "15 reviews", imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-luxury-bedroom-suite-resort-hotel-with-twin-bed-living_105762-2018.jpg", imageAlt: "Comfort Family Room" },
            { id: "accessible-room", brand: "Inclusive Stay", name: "Accessible Room", price: "PLN 250/night", rating: 4.4, reviewCount: "10 reviews", imageSrc: "http://img.b2bpic.net/free-photo/morning-routine-woman-pink-robe_197531-19618.jpg", imageAlt: "Accessible Room" }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSixteen
          title="What Our Guests Say"
          description="Hear directly from visitors who have experienced the charm and tranquility of Willa Anna Maria. We pride ourselves on creating memorable stays."
          testimonials={[
            { id: "1", name: "Monika Preston", role: "Traveler", company: "Google Review", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-smiling-stylish-woman-coat-joyfully-looking-camera-walking-through-city-street_574295-2122.jpg", imageAlt: "smiling woman professional headshot" },
            { id: "2", name: "Setting Sun", role: "Vacationer", company: "Google Review", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiling-worker-talking-phone_23-2147562047.jpg", imageAlt: "man happy professional headshot" },
            { id: "3", name: "Maria Lubicz-Kozłowska", role: "Guest", company: "Google Review", rating: 1, imageSrc: "http://img.b2bpic.net/free-photo/senior-woman-smiling_1187-1070.jpg", imageAlt: "senior woman smiling thoughtful" },
            { id: "4", name: "Anna Kowalska", role: "Tourist", company: "Booking.com", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/couple-taking-picture-while-travelling_329181-13777.jpg", imageAlt: "young couple smiling happy together" },
            { id: "5", name: "Piotr Nowak", role: "Holidaymaker", company: "TripAdvisor", rating: 4, imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-smiling-cute-model-with-pink-lips-girl-summer-colorful-dress-model-posing_158538-4786.jpg", imageAlt: "woman with glasses professional portrait" },
            { id: "6", name: "Karolina Wiśniewska", role: "Relaxation Seeker", company: "Direct Guest", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/young-man-playing-with-bubbles-while-out-city_23-2149333870.jpg", imageAlt: "man with beard casual portrait" }
          ]}
          kpiItems={[
            { value: "4.5/5", label: "Average Rating" },
            { value: "29+", label: "Guest Reviews" },
            { value: "8+", label: "Years in Service" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>
      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Find quick answers to common questions about booking, amenities, and your stay at Willa Anna Maria. We're here to help make your visit seamless."
          faqs={[
            { id: "faq1", title: "What are the check-in and check-out times?", content: "Check-in is typically from 3:00 PM, and check-out is by 11:00 AM. Please contact us directly if you require an earlier check-in or later check-out." },
            { id: "faq2", title: "Is parking available at Willa Anna Maria?", content: "Yes, complimentary private parking is available on-site for all our guests." },
            { id: "faq3", title: "Are pets allowed at the property?", content: "We understand pets are part of the family; however, we kindly ask you to contact us directly regarding our pet policy before booking." },
            { id: "faq4", title: "Do all rooms have a private patio?", content: "Most of our rooms feature a private patio with scenic views. Please check the specific room description when booking, or contact us for details." },
            { id: "faq5", title: "Is Wi-Fi available throughout the property?", content: "Yes, free high-speed Wi-Fi is available in all rooms and public areas of Willa Anna Maria." }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/smiling-woman-sitting-elegant-restaurant-with-tablet-talking-phone_1157-2099.jpg"
          imageAlt="Hotel reception desk with friendly staff"
          mediaAnimation="slide-up"
          mediaPosition="left"
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>
      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Contact Us"
          title="Plan Your Perfect Stay"
          description="Have questions or ready to book your tranquil getaway? Reach out to us directly for rates, availability, or any special requests. We're here to ensure your visit to Willa Anna Maria is exceptional."
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={true}
          inputPlaceholder="Your Email"
          buttonText="Send Inquiry"
          termsText="By sending an inquiry, you agree to our privacy policy and terms of service."
        />
      </div>
      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Willa Anna Maria"
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "Terms of Service", href: "#" }}
        />
      </div>
    </ThemeProvider>
  );
}

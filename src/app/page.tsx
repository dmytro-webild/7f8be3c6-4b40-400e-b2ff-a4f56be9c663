"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Award, CheckCircle, Clock, DollarSign, Flame, Gift, Globe, Heart, ShoppingCart, Shield, Star, Users, Zap, Smile } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="smallMedium"
      sizing="largeSmallSizeMediumTitles"
      background="blurBottom"
      cardStyle="gradient-mesh"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="Taste Of Trendz"
          navItems={[
            { name: "Home", id: "home" },
            { name: "Menu", id: "menu" },
            { name: "Why Us", id: "why-us" },
            { name: "Catering", id: "catering" },
            { name: "Contact", id: "contact" }
          ]}
          bottomLeftText="Open Daily Until 12:00 AM"
          bottomRightText="090381 96309"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardRotatedCarousel
          title="Sonarpur's Favorite Cloud Kitchen"
          description="Authentic Indian, Chinese & Tandoor delights delivered fresh to your door. 4.9★ rated by 138+ happy customers."
          background={{ variant: "gradient-bars" }}
          tag="Taste Of Trendz"
          tagIcon={Flame}
          tagAnimation="slide-up"
          buttons={[
            { text: "Call Now", href: "tel:+919038196309" },
            { text: "Order Online", href: "#menu" }
          ]}
          buttonAnimation="slide-up"
          carouselItems={[
            { id: "biryani", imageSrc: "http://img.b2bpic.net/free-photo/anise-pepper-near-rice-dish_23-2147894721.jpg?_wi=1", imageAlt: "Delicious Chicken Biryani" },
            { id: "tikka", imageSrc: "http://img.b2bpic.net/free-photo/shish-kebab-bay-leaves_23-2147717065.jpg?_wi=1", imageAlt: "Grilled Chicken Tikka Kebab" },
            { id: "chaap", imageSrc: "http://img.b2bpic.net/free-photo/top-view-chicken-chicken-with-herbs-lemon-garlic-sauce-cutting-board_140725-72374.jpg?_wi=1", imageAlt: "Tandoori Chicken Chaap" },
            { id: "chinese", imageSrc: "http://img.b2bpic.net/free-photo/noodles-prepared-with-meat-bell-peppers-sauce_141793-1222.jpg?_wi=1", imageAlt: "Chinese Noodles and Rice Combo" },
            { id: "tandoori", imageSrc: "http://img.b2bpic.net/free-photo/pork-kebab-plate-juicy-delicious-food_132075-14704.jpg?_wi=1", imageAlt: "Tandoori Platter Assortment" },
            { id: "biryani2", imageSrc: "http://img.b2bpic.net/free-photo/anise-pepper-near-rice-dish_23-2147894721.jpg?_wi=2", imageAlt: "Aromatic Biryani Rice" }
          ]}
          autoPlay={true}
          autoPlayInterval={4000}
          ariaLabel="Taste Of Trendz food gallery"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Sonarpur"
          description="4.9 ⭐ rating from 138+ verified customers. Fast delivery, authentic taste, and best prices in town."
          names={["Reliable Quality", "Fast Delivery", "Best Prices", "Fresh Ingredients", "Customer Favorite", "Top Rated", "24/7 Service", "Quality Assured"]}
          tag="Customer Reviews"
          tagIcon={Award}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          showCard={true}
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardFour
          title="Our Popular Dishes"
          description="Handcrafted meals made fresh daily. Order your favorites now and experience authentic flavors."
          tag="Top Sellers"
          tagIcon={Star}
          tagAnimation="slide-up"
          buttons={[
            { text: "View Full Menu", href: "tel:+919038196309" }
          ]}
          buttonAnimation="slide-up"
          products={[
            { id: "biryani", name: "Chicken Biryani", price: "₹200-300", variant: "Fragrant & Flavorful", imageSrc: "http://img.b2bpic.net/free-photo/anise-pepper-near-rice-dish_23-2147894721.jpg?_wi=3", imageAlt: "Chicken Biryani" },
            { id: "tikka", name: "Chicken Tikka Kebab", price: "₹180-250", variant: "Grilled & Spiced", imageSrc: "http://img.b2bpic.net/free-photo/shish-kebab-bay-leaves_23-2147717065.jpg?_wi=2", imageAlt: "Chicken Tikka Kebab" },
            { id: "chaap", name: "Chicken Chaap", price: "₹220-320", variant: "Tandoor Special", imageSrc: "http://img.b2bpic.net/free-photo/top-view-chicken-chicken-with-herbs-lemon-garlic-sauce-cutting-board_140725-72374.jpg?_wi=2", imageAlt: "Chicken Chaap" },
            { id: "chinese", name: "Chinese Combo", price: "₹150-250", variant: "Noodles & Rice", imageSrc: "http://img.b2bpic.net/free-photo/noodles-prepared-with-meat-bell-peppers-sauce_141793-1222.jpg?_wi=2", imageAlt: "Chinese Combo Meal" },
            { id: "tandoori", name: "Tandoori Platter", price: "₹300-450", variant: "Feast for 2", imageSrc: "http://img.b2bpic.net/free-photo/pork-kebab-plate-juicy-delicious-food_132075-14704.jpg?_wi=2", imageAlt: "Tandoori Platter" },
            { id: "biryani-special", name: "Special Biryani", price: "₹1-600", variant: "Premium Mix", imageSrc: "http://img.b2bpic.net/free-photo/anise-pepper-near-rice-dish_23-2147894721.jpg?_wi=4", imageAlt: "Special Biryani" }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureBento
          title="Why Choose Taste Of Trendz?"
          description="We deliver more than just food. We deliver trust, quality, and convenience to your table."
          tag="Our Strengths"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              title: "Affordable Pricing",              description: "Best quality at the lowest prices. ₹1-600 for every budget.",              bentoComponent: "icon-info-cards",              items: [
                { icon: DollarSign, label: "Budget Friendly", value: "₹1-600" },
                { icon: Zap, label: "Fresh Daily", value: "No Compromise" },
                { icon: Smile, label: "Loved by Locals", value: "4.9★ Rating" }
              ]
            },
            {
              title: "Fast & Fresh Delivery",              description: "Hot food delivered right to your doorstep. Quick, reliable, always on time.",              bentoComponent: "icon-info-cards",              items: [
                { icon: Zap, label: "Quick Delivery", value: "Within 45 Min" },
                { icon: Shield, label: "Quality Assured", value: "Fresh Always" },
                { icon: Clock, label: "Open Till Midnight", value: "12:00 AM" }
              ]
            },
            {
              title: "Authentic Cuisine",              description: "Indian, Chinese, and Tandoor specialties prepared with traditional recipes.",              bentoComponent: "icon-info-cards",              items: [
                { icon: Flame, label: "Indian Special", value: "Authentic" },
                { icon: Globe, label: "Chinese Favorites", value: "Pure Taste" },
                { icon: Award, label: "Tandoor Magic", value: "Signature" }
              ]
            }
          ]}
          carouselMode="buttons"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="What Our Customers Say"
          description="Real reviews from real customers in Sonarpur who love our food and service."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Customer Feedback"
          tagIcon={Heart}
          tagAnimation="slide-up"
          testimonials={[
            { id: "1", title: "Best Biryani in Sonarpur!", quote: "Very good quality and tasty food at low price. Highly recommended for biryani lovers.", name: "Raj Kumar", role: "Regular Customer", imageSrc: "http://img.b2bpic.net/free-photo/smiling-millennial-man-looking-camera-cafe-headshot-portrait_1163-5163.jpg", imageAlt: "Raj Kumar" },
            { id: "2", title: "Efficient and Delicious", quote: "Efficient delivery and great customer support. They always deliver on time and fresh.", name: "Priya Sharma", role: "Family Customer", imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-business-man_23-2148514859.jpg", imageAlt: "Priya Sharma" },
            { id: "3", title: "Late Night Savior", quote: "Perfect for late-night cravings. Quality never compromises even at midnight orders.", name: "Arjun Singh", role: "Student", imageSrc: "http://img.b2bpic.net/free-photo/woman-bed-showing-ok-gesture_23-2147767529.jpg", imageAlt: "Arjun Singh" },
            { id: "4", title: "Amazing Chinese Food", quote: "Their Chinese dishes are authentic and delicious. Best value for money in the area.", name: "Sneha Dey", role: "Working Professional", imageSrc: "http://img.b2bpic.net/free-photo/close-up-view-smiling-woman-looking-camera-with-smartphone_197531-33571.jpg", imageAlt: "Sneha Dey" },
            { id: "5", title: "Party Catering at Best!", quote: "Ordered catering for my birthday. Food was amazing and service was professional.", name: "Vikram Patel", role: "Event Host", imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-smiling-holding-her-chin_23-2149374984.jpg", imageAlt: "Vikram Patel" },
            { id: "6", title: "Quality & Consistency", quote: "Ordering for 2 months now. Consistency and quality are unmatched at this price point.", name: "Ananya Gupta", role: "Regular Customer", imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-posing-while-nature-adventure_23-2148647990.jpg", imageAlt: "Ananya Gupta" }
          ]}
        />
      </div>

      <div id="quick-order" data-section="quick-order">
        <ContactCTA
          tag="Ready to Order?"
          tagIcon={ShoppingCart}
          tagAnimation="slide-up"
          title="Order Your Favorite Food Now"
          description="Call us, order online, or message on WhatsApp. Multiple ways to satisfy your cravings!"
          buttons={[
            { text: "📞 Call Now: 090381 96309", href: "tel:+919038196309" },
            { text: "💬 WhatsApp Order", href: "https://wa.me/919038196309" },
            { text: "🛒 Order Online", href: "#menu" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "gradient-bars" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="catering" data-section="catering">
        <PricingCardTwo
          title="Catering & Bulk Orders"
          description="Perfect for parties, events, and celebrations. Customized menus for your special occasions."
          tag="Special Events"
          tagIcon={Gift}
          tagAnimation="slide-up"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            { text: "Get Catering Quote", href: "tel:+919038196309" }
          ]}
          buttonAnimation="slide-up"
          plans={[
            { id: "small-party", badge: "Up to 10 Guests", badgeIcon: Users, price: "₹500-1000", subtitle: "Perfect for small gatherings", buttons: [{ text: "Request Quote", href: "tel:+919038196309" }], features: ["Customizable menu", "Hot & fresh delivery", "Serves 10 people", "Disposable packaging", "Free consultation"] },
            { id: "medium-party", badge: "10-50 Guests", badgeIcon: Users, price: "₹2000-5000", subtitle: "Most popular for events", buttons: [{ text: "Request Quote", href: "tel:+919038196309" }], features: ["Full menu selection", "Professional setup", "Serves 10-50 people", "Equipment provided", "Priority delivery"] },
            { id: "large-event", badge: "50+ Guests", badgeIcon: Users, price: "Custom Pricing", subtitle: "Large celebrations & events", buttons: [{ text: "Request Quote", href: "tel:+919038196309" }], features: ["Dedicated event team", "Custom menu planning", "Full setup & service", "Serves unlimited guests", "Special discounts"] }
          ]}
        />
      </div>

      <div id="location" data-section="location">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Visit Us in Sonarpur" }
          ]}
          buttons={[
            { text: "Get Directions", href: "https://maps.google.com/?q=Taste+Of+Trendz+Sonarpur" },
            { text: "Call Now", href: "tel:+919038196309" }
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Taste Of Trendz"
          columns={[
            {
              items: [
                { label: "📞 Call: 090381 96309", href: "tel:+919038196309" },
                { label: "📍 P.O 523, Sahid Biswanath Sarani, Sonarpur, West Bengal 700149", href: "https://maps.google.com/?q=Taste+Of+Trendz+Sonarpur" },
                { label: "⏰ Open Daily Until 12:00 AM", href: "#" }
              ]
            },
            {
              items: [
                { label: "Order Online", href: "#menu" },
                { label: "View Menu", href: "#menu" },
                { label: "Catering", href: "#catering" }
              ]
            },
            {
              items: [
                { label: "WhatsApp", href: "https://wa.me/919038196309" },
                { label: "Google Maps", href: "https://maps.google.com/?q=Taste+Of+Trendz+Sonarpur" },
                { label: "Call Us", href: "tel:+919038196309" }
              ]
            },
            {
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Contact Us", href: "tel:+919038196309" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardEleven from '@/components/sections/feature/FeatureCardEleven';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TeamCardThree from '@/components/sections/team/TeamCardThree';
import TestimonialCardFour from '@/components/sections/testimonial/TestimonialCardFour';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Sparkles, Instagram } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="small"
      sizing="medium"
      background="noiseGradient"
      cardStyle="noise-gradient"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Serenity Pilates"
          button={{
            text: "Book Class",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="Serenity Pilates"
          description="Transform your body and mind through mindful pilates practice"
          buttons={[
            {
              text: "Start Your Journey",
              href: "contact"
            },
            {
              text: "Learn More",
              href: "about"
            }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765795731830-llykz1hx.jpg"
          imageAlt="Peaceful pilates studio with woman on mat"
          showDimOverlay={true}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About Serenity Pilates"
          description={[
            "Welcome to Serenity Pilates, where we believe in the transformative power of mindful movement. Our studio is dedicated to helping you build strength, flexibility, and inner peace through authentic pilates practice.",
            "With certified instructors and a welcoming community, we create a safe space for everyone to achieve their wellness goals. Whether you are a beginner exploring pilates for the first time or an advanced practitioner seeking challenge, we have the perfect class for your journey."
          ]}
          buttons={[
            {
              text: "View Classes",
              href: "classes"
            }
          ]}
          showBorder={false}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="classes" data-section="classes">
        <FeatureCardEleven
          title="Our Class Offerings"
          description="Choose the perfect pilates class for your fitness level and goals"
          features={[
            {
              id: 1,
              title: "Beginner Fundamentals",
              description: "Perfect for newcomers to pilates. Learn proper form, breathing techniques, and core basics. Build confidence as you develop a strong foundation in just 4-6 weeks.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765795732573-qzbweuee.jpg",
              imageAlt: "Beginner pilates class"
            },
            {
              id: 2,
              title: "Intermediate Strength",
              description: "Ready for more challenge? This class strengthens your core, improves posture, and increases flexibility. Suitable for those with pilates experience or good overall fitness.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765795733218-7yi222ru.jpg",
              imageAlt: "Intermediate pilates training"
            },
            {
              id: 3,
              title: "Advanced Reformer",
              description: "For experienced practitioners seeking intensity and refinement. Advanced techniques using the reformer machine for complete body transformation and peak performance.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765795734334-oxh80dtc.jpg",
              imageAlt: "Advanced pilates reformer class"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          usePrimaryButtonImage={false}
          tag="How It Works"
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardThree
          title="Membership Plans"
          description="Choose the plan that fits your lifestyle and wellness goals"
          plans={[
            {
              id: "drop-in",
              price: "$25",
              name: "Drop-In Class",
              buttons: [
                {
                  text: "Book Now",
                  href: "contact"
                },
                {
                  text: "Learn More",
                  href: "#"
                }
              ],
              features: [
                "Single class access",
                "All class levels welcome",
                "Use of studio facilities",
                "Valid for 30 days"
              ]
            },
            {
              id: "monthly",
              badge: "Most Popular",
              badgeIcon: Sparkles,
              price: "$99",
              name: "Monthly Unlimited",
              buttons: [
                {
                  text: "Get Started",
                  href: "contact"
                },
                {
                  text: "Chat to us",
                  href: "contact"
                }
              ],
              features: [
                "Unlimited classes per month",
                "All class types included",
                "Priority booking",
                "Member discount on workshops",
                "Access 24/7 member resources"
              ]
            },
            {
              id: "quarterly",
              price: "$249",
              name: "3-Month Bundle",
              buttons: [
                {
                  text: "Get Started",
                  href: "contact"
                },
                {
                  text: "Chat to us",
                  href: "contact"
                }
              ],
              features: [
                "Unlimited classes for 3 months",
                "Save 15% vs monthly",
                "Priority booking",
                "One free private session",
                "Member events access",
                "Nutrition guide included"
              ]
            }
          ]}
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="instructors" data-section="instructors">
        <TeamCardThree
          title="Meet Our Instructors"
          description="Certified professionals dedicated to your wellness journey"
          members={[
            {
              id: "1",
              name: "Emma Thompson",
              role: "Lead Instructor",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765795735113-d6jp3el1.jpg",
              imageAlt: "Emma Thompson pilates instructor",
              socialLinks: [
                {
                  icon: Instagram,
                  url: "https://instagram.com"
                }
              ]
            },
            {
              id: "2",
              name: "Sarah Mitchell",
              role: "Reformer Specialist",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765795735800-0hkpvl3y.jpg",
              imageAlt: "Sarah Mitchell reformer instructor",
              socialLinks: [
                {
                  icon: Instagram,
                  url: "https://instagram.com"
                }
              ]
            },
            {
              id: "3",
              name: "Jessica Chen",
              role: "Flexibility Coach",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765795736665-40kq4qfd.jpg",
              imageAlt: "Jessica Chen flexibility coach",
              socialLinks: [
                {
                  icon: Instagram,
                  url: "https://instagram.com"
                }
              ]
            },
            {
              id: "4",
              name: "Rachel Green",
              role: "Beginner Specialist",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765795737615-e9eulcuy.jpg",
              imageAlt: "Rachel Green pilates instructor",
              socialLinks: [
                {
                  icon: Instagram,
                  url: "https://instagram.com"
                }
              ]
            }
          ]}
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFour
          title="What Our Members Say"
          description="Real transformations from our pilates community"
          testimonials={[
            {
              id: "1",
              name: "Michelle Rodriguez",
              role: "Marketing Manager",
              company: "Tech Corp",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765795738571-8jzj3w41.jpg",
              imageAlt: "Michelle Rodriguez"
            },
            {
              id: "2",
              name: "Jennifer Park",
              role: "Yoga Enthusiast",
              company: "Wellness Community",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765795739394-k9i11cx6.jpg",
              imageAlt: "Jennifer Park"
            },
            {
              id: "3",
              name: "Amanda Foster",
              role: "Fitness Coach",
              company: "Health First",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765795740323-rwmcpaba.jpg",
              imageAlt: "Amanda Foster"
            },
            {
              id: "4",
              name: "Lisa Anderson",
              role: "Pilates Instructor",
              company: "Studio Manager",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1765795741089-4rl5ytva.jpg",
              imageAlt: "Lisa Anderson"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about our classes and studio"
          faqs={[
            {
              id: "1",
              title: "Do I need previous pilates experience?",
              content: "No! Our Beginner Fundamentals class is designed specifically for newcomers. We also have options for those with prior experience. Our instructors will help you choose the right class level."
            },
            {
              id: "2",
              title: "What should I wear to class?",
              content: "Wear comfortable, breathable clothing that allows free movement. Avoid loose clothing that might get in the way. You will be barefoot during class, so clean feet are appreciated. Grip socks are optional."
            },
            {
              id: "3",
              title: "How long until I see results?",
              content: "Many members notice improved posture and core strength within 2-3 weeks. Physical transformations typically become visible after 4-6 consistent weeks. Results vary based on frequency and fitness level."
            },
            {
              id: "4",
              title: "Can I freeze my membership?",
              content: "Yes, we offer membership freezes for up to 3 months. Contact us directly to arrange this option if your circumstances change temporarily."
            },
            {
              id: "5",
              title: "What if I need to modify exercises?",
              content: "Our instructors are trained to offer modifications for all fitness levels and any physical limitations. Always communicate with your instructor about injuries or concerns."
            },
            {
              id: "6",
              title: "Do you offer private sessions?",
              content: "Yes! One-on-one private sessions are available for personalized coaching. Contact us for pricing and availability."
            }
          ]}
          textPosition="left"
          useInvertedBackground="noInvert"
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Start Your Pilates Journey Today"
          description="Book your first class or ask us any questions. We are excited to help you transform your body and mind."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Your Email",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number (optional)",
              required: false
            },
            {
              name: "class",
              type: "text",
              placeholder: "Preferred Class Level",
              required: false
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your fitness goals or any questions you have...",
            rows: 5,
            required: false
          }}
          useInvertedBackground="noInvert"
          buttonText="Book Class"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Serenity Pilates"
          columns={[
            {
              items: [
                {
                  label: "Classes",
                  href: "classes"
                },
                {
                  label: "Instructors",
                  href: "instructors"
                },
                {
                  label: "Pricing",
                  href: "pricing"
                }
              ]
            },
            {
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Contact",
                  href: "contact"
                },
                {
                  label: "FAQ",
                  href: "faq"
                }
              ]
            },
            {
              items: [
                {
                  label: "Studio Hours",
                  href: "#"
                },
                {
                  label: "Privacy Policy",
                  href: "#"
                },
                {
                  label: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
import Hero from './components/Hero';
import WearYourStory from './components/WearYourStory';
import FeatureCarousel from './components/FeatureCarousel';
import PortfolioGrid from './components/PortfolioGrid';
import CustomerCases from './components/CustomerCases';
import SecurityCertifications from './components/SecurityCertifications';
import Timeline from './components/Timeline';
import Marquee from './components/Marquee';
import ContactForm from './components/ContactForm';
import NewsletterSubscribe from './components/NewsletterSubscribe';

export default function Home() {
  return (
    <>
      <Hero />
      <WearYourStory />
      <PortfolioGrid />
      <FeatureCarousel />
      <CustomerCases />
      <SecurityCertifications />
      <Timeline />
      <ContactForm />
      <NewsletterSubscribe />
    </>
  );
}

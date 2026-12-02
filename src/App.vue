<template>
  <Header />
  <main>
    <HeroSection />
    <AboutSection />
    <ProjectsSection />
    <TimelineSection />
    <ContactSection />
  </main>
  <Footer />
  <ScrollToTopButton />
  <VisitorCounter />
</template>

<script>
import Header from './components/Header.vue';
import HeroSection from './components/HeroSection.vue';
import AboutSection from './components/AboutSection.vue';
import ProjectsSection from './components/ProjectsSection.vue';
import TimelineSection from './components/TimelineSection.vue';
import ContactSection from './components/ContactSection.vue';
import ScrollToTopButton from './components/ScrollToTopButton.vue';
import Footer from './components/Footer.vue';
import VisitorCounter from './components/VisitorCounter.vue';

export default {
  name: 'PortfolioPage',
  components: { Header, HeroSection, AboutSection, ProjectsSection, TimelineSection, ContactSection, ScrollToTopButton, Footer, VisitorCounter }
};
</script>

import { Variants } from 'framer-motion'

// Fade in from bottom
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
}

// Fade in from left
export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
}

// Fade in from right
export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
}

// Scale in animation
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
}

// Pop in with spring
export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 20
    }
  }
}

// Stagger children
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

// Stagger with delay
export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
}

// Card hover effect
export const cardHover = {
  rest: {
    scale: 1,
    y: 0,
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
  },
  hover: {
    scale: 1.02,
    y: -8,
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    transition: {
      duration: 0.3,
      ease: 'easeOut'
    }
  }
}

// Button press effect
export const buttonTap = {
  whileHover: { scale: 1.05, y: -2 },
  whileTap: { scale: 0.95 }
}

// Image zoom on hover
export const imageZoom = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.4,
      ease: 'easeOut'
    }
  }
}

// Slide in from side
export const slideInFromLeft: Variants = {
  hidden: { x: -50, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      damping: 20,
      stiffness: 100
    }
  }
}

// Navbar scroll animation
export const navbarVariants: Variants = {
  top: {
    backgroundColor: 'rgba(255, 255, 255, 0)',
    boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
    paddingTop: '1.5rem',
    paddingBottom: '1.5rem'
  },
  scrolled: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    paddingTop: '1rem',
    paddingBottom: '1rem',
    transition: {
      duration: 0.3,
      ease: 'easeInOut'
    }
  }
}

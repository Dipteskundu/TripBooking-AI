export function revealProps({
  reducedMotion,
  y = 40,
  duration = 0.5,
  delay = 0,
  once = true,
  amount = 0.25,
} = {}) {
  const dy = reducedMotion ? 0 : y;
  const d = reducedMotion ? 0 : duration;

  return {
    initial: { opacity: 0, y: dy },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: d, ease: "easeOut", delay },
    viewport: { once, amount },
  };
}

export function staggerVariants({
  reducedMotion,
  staggerChildren = 0.1,
  y = 20,
  duration = 0.45,
} = {}) {
  if (reducedMotion) {
    return {
      container: {
        hidden: { opacity: 1 },
        show: { opacity: 1 },
      },
      item: {
        hidden: { opacity: 1, y: 0 },
        show: { opacity: 1, y: 0 },
      },
    };
  }

  return {
    container: {
      hidden: { opacity: 1 },
      show: {
        opacity: 1,
        transition: { staggerChildren },
      },
    },
    item: {
      hidden: { opacity: 0, y },
      show: { opacity: 1, y: 0, transition: { duration, ease: "easeOut" } },
    },
  };
}

export const hoverLift = {
  whileHover: { scale: 1.04 },
  transition: { type: "spring", stiffness: 200 },
};

export const buttonMotion = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.95 },
  transition: { type: "spring", stiffness: 300, damping: 22 },
};


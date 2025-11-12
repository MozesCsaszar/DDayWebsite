export function rotate(element: HTMLElement, duration: number) {
  return element.animate(
    [
      {
        transform: "rotateY(0)",
      },
      {
        transform: "rotateY(180deg)",
      },
    ],
    { duration, iterations: 1, fill: "forwards" }
  );
}

export function animateToCenter(
  element: HTMLImageElement,
  duration: number,
  parent: HTMLElement | null = null,
  maxSize: number = 100
): Animation {
  const [windowX, windowY] = [window.screenLeft, window.screenTop];
  const [scrollX, scrollY] = [window.scrollX, window.scrollY];
  const [windowWidth, windowHeight] = [window.innerWidth, window.innerHeight];
  const [width, height] = [element.offsetWidth, element.offsetHeight];

  const [imgWidth, imgHeight] = [element.naturalWidth, element.naturalHeight];

  const [widthRatio, heightRation] = [
    windowWidth / imgWidth,
    windowHeight / imgHeight,
  ];

  let expandedWidth = 0,
    expandedHeight = 0;
  if (widthRatio < heightRation) {
    expandedWidth = windowWidth;
    expandedHeight = imgHeight * widthRatio;
  } else {
    expandedHeight = windowHeight;
    expandedWidth = imgWidth * heightRation;
  }

  const animatedElement: HTMLElement = parent ?? element;
  const boxShadowSize =
    2 * (windowWidth > windowHeight ? windowWidth : windowHeight);

  return animatedElement.animate(
    [
      // center
      {
        width: `${width}px`,
        height: `${height}px`,
        position: "absolute",
        top: `${scrollY + animatedElement.getBoundingClientRect().top}px`,
        left: `${scrollX + animatedElement.getBoundingClientRect().left}px`,
        zIndex: "1100",
        boxShadow: "none",
      },
      {
        width: `${width}px`,
        height: `${height}px`,
        top: `${windowY + scrollY + windowHeight / 2 - height / 2}px`,
        left: `${windowX + scrollX + windowWidth / 2 - width / 2}px`,
        boxShadow: `0 0 ${boxShadowSize}px ${boxShadowSize}px var(--dark-color)`,
      },
      //   enlarge
      {
        position: "absolute",
        width: `${expandedWidth}px`,
        height: `${expandedHeight}px`,
        top: `${
          windowY + scrollY + windowHeight / 2 - windowY - expandedHeight / 2
        }px`,
        left: `${
          windowX + scrollX + windowWidth / 2 - windowY - expandedWidth / 2
        }px`,
        zIndex: "1100",
        boxShadow: `0 0 ${boxShadowSize}px ${boxShadowSize}px var(--dark-color)`,
      },
    ],
    { duration, iterations: 1, fill: "forwards" }
  );
}

export function rotateBack(
  element: HTMLElement,
  duration: number,
  degrees: number
) {
  return element.animate(
    [
      {
        transform: `rotateZ(${degrees}deg)`,
      },
    ],
    { duration, fill: "forwards", easing: "ease-in-out" }
  );
}

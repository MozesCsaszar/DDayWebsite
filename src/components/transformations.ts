export function rotate(element: HTMLElement, duration: number) {
  return element.animate(
    [
      {
        transform: " rotateY(0)",
      },
      {
        transform: " rotateY(180deg)",
      },
    ],
    { duration, iterations: 1, fill: "forwards" }
  );
}

export function animateToCenter(
  element: HTMLElement,
  duration: number
): Animation {
  const [windowX, windowY] = [window.screenLeft, window.screenTop];
  const [scrollX, scrollY] = [window.scrollX, window.scrollY];
  const [windowWidth, windowHeight] = [window.innerWidth, window.innerHeight];
  const [width, height] = [element.offsetWidth, element.offsetHeight];

  return element.animate(
    [
      // center
      {
        width: `${width}px`,
        height: `${height}px`,
        position: "absolute",
        top: `${scrollY + element.getBoundingClientRect().top}px`,
        left: `${scrollX + element.getBoundingClientRect().left}px`,
        zIndex: "100",
      },
      {
        width: `${width}px`,
        height: `${height}px`,
        top: `${windowY + scrollY + windowHeight / 2 - height / 2}px`,
        left: `${windowX + scrollX + windowWidth / 2 - width / 2}px`,
      },
      //   enlarge
      {
        position: "absolute",
        width: `90vw`,
        height: `90vh`,
        top: `calc(${windowY + scrollY + windowHeight / 2}px - 45vh)`,
        left: `calc(${windowX + scrollX + windowWidth / 2}px - 45vw)`,
        zIndex: "100",
      },
    ],
    { duration, iterations: 1, fill: "forwards" }
  );
}

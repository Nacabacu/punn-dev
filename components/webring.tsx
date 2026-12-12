import Image from 'next/image';

/** Both logos are rendered and swapped with CSS, so there is no theme flash or hydration gate. */
const Webring = () => (
  <a
    href="https://webring.wonderful.software#punn.dev"
    title="วงแหวนเว็บ"
    className="grid size-9 place-items-center rounded-md opacity-80 transition-opacity hover:opacity-100"
  >
    <Image
      alt="วงแหวนเว็บ"
      width={22}
      height={22}
      src="/webring-light.svg"
      className="dark:hidden"
    />
    <Image
      alt="วงแหวนเว็บ"
      width={22}
      height={22}
      src="/webring-dark.svg"
      className="hidden dark:block"
    />
  </a>
);

export default Webring;

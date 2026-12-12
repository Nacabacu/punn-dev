import Image from 'next/image';

/** Both logos are rendered and swapped with CSS, so there is no theme flash or hydration gate. */
const Webring = () => {
  return (
    <a
      className="ml-6 sm:ml-8"
      href="https://webring.wonderful.software#punn.dev"
      title="วงแหวนเว็บ"
    >
      <Image
        alt="วงแหวนเว็บ"
        width="28"
        height="28"
        src="/webring-light.svg"
        className="dark:hidden"
      />
      <Image
        alt="วงแหวนเว็บ"
        width="28"
        height="28"
        src="/webring-dark.svg"
        className="hidden dark:block"
      />
    </a>
  );
};

export default Webring;

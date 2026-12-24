import Image from 'next/image';

const LABEL = 'วงแหวนเว็บ (Thai webring)';

/** Both logos are rendered and swapped with CSS, so there is no theme flash or hydration gate. */
const Webring = () => (
  <a
    href="https://webring.wonderful.software#punn.dev"
    title={LABEL}
    aria-label={LABEL}
    data-track="webring_clicked"
    className="grid size-11 place-items-center rounded-md opacity-80 transition-opacity hover:opacity-100 sm:size-9"
  >
    <Image alt="" width={22} height={22} src="/webring-light.svg" className="dark:hidden" />
    <Image alt="" width={22} height={22} src="/webring-dark.svg" className="hidden dark:block" />
  </a>
);

export default Webring;

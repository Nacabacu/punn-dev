import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import IconWrapper from './iconWrapper';
import LinkWrapper from './linkWrapper';

interface NotFoundProps {
  notFoundMessage: string;
  url: string;
  icon?: IconDefinition;
}

const NotFoundTemplate = ({ notFoundMessage, url, icon }: NotFoundProps) => {
  return (
    <div className="bg-background dark:bg-backgroundDark flex h-full grow flex-col items-center justify-center">
      <div className="text-primary dark:text-primaryDark text-2xl font-extrabold">
        {notFoundMessage}
      </div>
      <LinkWrapper url={url}>
        <div className="mt-8 flex items-center space-x-2 text-xl">
          <span>Back to Blog</span>
          {icon && <IconWrapper className="h-7 w-7 text-xl" icon={icon} />}
        </div>
      </LinkWrapper>
    </div>
  );
};

export default NotFoundTemplate;

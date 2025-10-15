import className from 'classnames';
import { useRouter } from 'next/router';

type IVerticalFeatureRowProps = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
  icon?: React.ReactNode;
};

const VerticalFeatureRow = (props: IVerticalFeatureRowProps) => {
  const verticalFeatureClass = className(
    'mt-20',
    'flex',
    'flex-wrap',
    'items-center',
    {
      'flex-row-reverse': props.reverse,
    },
  );

  const router = useRouter();

  return (
    <div className={verticalFeatureClass}>
      <div className="w-full text-center sm:w-1/2 sm:px-6">
        <div className="card gradient-border animate-fade-in card-hover hover:shadow-lg">
          <h3 className="mb-2 text-3xl font-semibold">
            <span className="gradient-text">{props.title}</span>
          </h3>
          <div className="mt-4 text-xl leading-9 text-gray-600">
            {props.description}
          </div>
        </div>
      </div>

      <div className="animate-slide-up w-full p-6 sm:w-1/2">
        <div className="overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
          <img
            src={`${router.basePath}${props.image}`}
            alt={props.imageAlt}
            className="h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
};

export { VerticalFeatureRow };

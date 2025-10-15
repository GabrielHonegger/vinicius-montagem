import Image from 'next/image';


type ILogoProps = {
  xl?: boolean;
};

const Logo = (props: ILogoProps) => {
  const fontStyle = props.xl
    ? 'font-bold text-primary-500 text-sm sm:text-xl'
    : 'font-bold text-sm sm:text-xl';

  return (
    <span className={`inline-flex items-center ${fontStyle}`}>
      <Image
        src="/logo.png"
        width={100}
        height={100}
alt="Vinícius Montagem - Especialista em montagem de móveis residenciais e corporativos em Aracaju-SE"
        className={`${props.xl ? 'w-12 sm:w-16 mt-2' : 'w-12 sm:w-16 mt-2'} object-contain`}
        priority
      />
    </span>
  );
};

export { Logo };

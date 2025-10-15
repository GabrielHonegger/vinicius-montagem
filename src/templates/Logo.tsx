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
alt="Paulo Montador de Móveis - Especialista em montagem de móveis residenciais e corporativos em Ribeirão Preto-SP"
        className={`${props.xl ? 'w-20 sm:w-24 mt-2' : 'w-20 sm:w-24 mt-2'} object-contain`}
        priority
      />
    </span>
  );
};

export { Logo };

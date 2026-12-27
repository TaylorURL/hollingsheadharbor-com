import {
  CONTACT_EMAIL,
  PHONE_DISPLAY,
  PHONE_NUMBER,
} from '../../../constants/companies/CompanyConstants';

function PhoneAndEmail() {
  return (
    <>
      <a
        href={`tel:${PHONE_NUMBER}`}
        className="pressable figure-tabular block w-fit whitespace-nowrap font-display text-[2.5rem] font-bold leading-[1.1] tracking-tight text-accent underline-offset-8 hover:underline md:text-[3.25rem]"
      >
        {PHONE_DISPLAY}
      </a>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="text-link mt-2 inline-flex min-h-control items-center text-lead"
      >
        {CONTACT_EMAIL}
      </a>
    </>
  );
}

export default PhoneAndEmail;

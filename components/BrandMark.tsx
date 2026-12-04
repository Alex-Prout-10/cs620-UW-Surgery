type BrandMarkProps = {
  className: string;
};

export default function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 56"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M24 2.5C18.2 6 11.1 7.2 4 7.6v20.6c0 11 7.6 19.8 20 24.5 12.4-4.7 20-13.5 20-24.5V7.6C36.9 7.2 29.8 6 24 2.5Z"
        fill="#c5050c"
        stroke="#d6b46f"
        strokeWidth="1.7"
      />
      <path
        d="M24 6.4c-5.1 2.8-10.8 3.8-16.4 4.2v17.1c0 9.4 6.1 16.9 16.4 21.1 10.3-4.2 16.4-11.7 16.4-21.1V10.6C34.8 10.2 29.1 9.2 24 6.4Z"
        stroke="#fff1d0"
        strokeOpacity=".78"
        strokeWidth=".85"
      />
      <path
        d="M12.3 15.3H15L18.6 41.4L24 12.15L29.4 41.4L33 15.3H35.7"
        stroke="#d6b46f"
        strokeWidth="5.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M12.3 15.3H15L18.6 41.4L24 12.15L29.4 41.4L33 15.3H35.7"
        stroke="#fff"
        strokeWidth="3.24"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

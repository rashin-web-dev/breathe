import React from "react";
import PropTypes from "prop-types";

/**
 * @Author atefe moslemi
 * @Since 1 Aug 2022
 * */

function SvgIcon({ name, color, size = 24, fill }) {
  switch (name) {
    case "activity":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 12C7 12 5 4 9 4C13 4 11 20 15 20C19 20 17 12 21 12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "playButton":
      return (
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_f_8889_1267)">
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M40.0014 73.3332C58.4109 73.3332 73.3348 58.4093 73.3348 39.9998C73.3348 21.5903 58.4109 6.6665 40.0014 6.6665C21.5919 6.6665 6.66809 21.5903 6.66809 39.9998C6.66809 58.4093 21.5919 73.3332 40.0014 73.3332ZM39.9558 27.806C41.5524 28.637 43.4741 29.956 45.78 31.5387L46.046 31.7213C47.8086 32.9309 49.3178 33.9666 50.4068 34.9272C51.5398 35.9265 52.5878 37.154 52.8858 38.8501C53.0195 39.6109 53.0195 40.3887 52.8858 41.1495C52.5878 42.8456 51.5398 44.0731 50.4068 45.0724C49.3178 46.033 47.8086 47.0687 46.046 48.2783L45.7798 48.461C43.474 50.0437 41.5523 51.3627 39.9558 52.1936C38.3466 53.0311 36.502 53.6865 34.5511 53.1236C33.7094 52.8807 32.9212 52.479 32.231 51.9386C30.6171 50.6749 30.0993 48.782 29.8747 46.9972C29.6525 45.2315 29.6526 42.9259 29.6527 40.1716V39.8279C29.6526 37.0737 29.6525 34.7682 29.8747 33.0025C30.0993 31.2176 30.6171 29.3247 32.231 28.0611C32.9212 27.5206 33.7094 27.1189 34.5511 26.8761C36.502 26.3131 38.3466 26.9686 39.9558 27.806Z"
              fill="white"
            />
          </g>
          <path
            d="M45.7772 31.5385C43.4713 29.9558 41.5496 28.6368 39.953 27.8059C38.3438 26.9684 36.4992 26.3129 34.5483 26.8759C33.7066 27.1187 32.9184 27.5204 32.2282 28.0609C30.6143 29.3246 30.0965 31.2174 29.8719 33.0023C29.6497 34.768 29.6498 37.0735 29.6499 39.8277V40.1714C29.6498 42.9256 29.6497 45.2313 29.8719 46.997C30.0965 48.7818 30.6143 50.6747 32.2282 51.9384C32.9184 52.4788 33.7066 52.8806 34.5483 53.1234C36.4992 53.6863 38.3438 53.0309 39.953 52.1934C41.5495 51.3625 43.4712 50.0435 45.777 48.4608L46.0432 48.2781C47.8058 47.0685 49.315 46.0328 50.404 45.0723C51.537 44.0729 52.585 42.8454 52.883 41.1493C53.0167 40.3886 53.0167 39.6107 52.883 38.8499C52.585 37.1538 51.537 35.9264 50.404 34.927C49.315 33.9665 47.8058 32.9307 46.0432 31.7212L45.7772 31.5385Z"
            fill="#3D3069"
          />
          <defs>
            <filter
              id="filter0_f_8889_1267"
              x="2.66809"
              y="2.6665"
              width="74.6666"
              height="74.6666"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="2"
                result="effect1_foregroundBlur_8889_1267"
              />
            </filter>
          </defs>
        </svg>
      );
    case "home-2":
      return (
        <svg
          width="25"
          height="24"
          viewBox="0 0 25 24"
          fill={fill}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20.64 6.82L14.88 2.79C13.31 1.69 10.9 1.75 9.39001 2.92L4.38001 6.83C3.38001 7.61 2.59001 9.21 2.59001 10.47V17.37C2.59001 19.92 4.66001 22 7.21001 22H17.99C20.54 22 22.61 19.93 22.61 17.38V10.6C22.61 9.25 21.74 7.59 20.64 6.82ZM13.35 18C13.35 18.41 13.01 18.75 12.6 18.75C12.19 18.75 11.85 18.41 11.85 18V15C11.85 14.59 12.19 14.25 12.6 14.25C13.01 14.25 13.35 14.59 13.35 15V18Z"
            fill={fill}
            stroke={color}
          />
        </svg>
      );
    case "home_fill":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20.04 6.82L14.28 2.79C12.71 1.69 10.3 1.75 8.79 2.92L3.78 6.83C2.78 7.61 1.99 9.21 1.99 10.47V17.37C1.99 19.92 4.06 22 6.61 22H17.39C19.94 22 22.01 19.93 22.01 17.38V10.6C22.01 9.25 21.14 7.59 20.04 6.82ZM12.75 18C12.75 18.41 12.41 18.75 12 18.75C11.59 18.75 11.25 18.41 11.25 18V15C11.25 14.59 11.59 14.25 12 14.25C12.41 14.25 12.75 14.59 12.75 15V18Z"
            fill="#1E1919"
          />
        </svg>
      );
    case "category":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={fill}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 10.25H5C3.87908 10.25 3.08544 9.94333 2.57105 9.42895C2.05667 8.91456 1.75 8.12092 1.75 7V5C1.75 3.87908 2.05667 3.08544 2.57105 2.57105C3.08544 2.05667 3.87908 1.75 5 1.75H7C8.12092 1.75 8.91456 2.05667 9.42895 2.57105C9.94333 3.08544 10.25 3.87908 10.25 5V7C10.25 8.12092 9.94333 8.91456 9.42895 9.42895C8.91456 9.94333 8.12092 10.25 7 10.25ZM5 2.25C4.15353 2.25 3.43049 2.4274 2.92895 2.92895C2.4274 3.43049 2.25 4.15353 2.25 5V7C2.25 7.84647 2.4274 8.56951 2.92895 9.07105C3.43049 9.5726 4.15353 9.75 5 9.75H7C7.84647 9.75 8.56951 9.5726 9.07105 9.07105C9.5726 8.56951 9.75 7.84647 9.75 7V5C9.75 4.15353 9.5726 3.43049 9.07105 2.92895C8.56951 2.4274 7.84647 2.25 7 2.25H5Z"
            fill={fill}
            stroke={color}
          />
          <path
            d="M19 10.25H17C15.8791 10.25 15.0854 9.94333 14.5711 9.42895C14.0567 8.91456 13.75 8.12092 13.75 7V5C13.75 3.87908 14.0567 3.08544 14.5711 2.57105C15.0854 2.05667 15.8791 1.75 17 1.75H19C20.1209 1.75 20.9146 2.05667 21.4289 2.57105C21.9433 3.08544 22.25 3.87908 22.25 5V7C22.25 8.12092 21.9433 8.91456 21.4289 9.42895C20.9146 9.94333 20.1209 10.25 19 10.25ZM17 2.25C16.1535 2.25 15.4305 2.4274 14.9289 2.92895C14.4274 3.43049 14.25 4.15353 14.25 5V7C14.25 7.84647 14.4274 8.56951 14.9289 9.07105C15.4305 9.5726 16.1535 9.75 17 9.75H19C19.8465 9.75 20.5695 9.5726 21.0711 9.07105C21.5726 8.56951 21.75 7.84647 21.75 7V5C21.75 4.15353 21.5726 3.43049 21.0711 2.92895C20.5695 2.4274 19.8465 2.25 19 2.25H17Z"
            fill={fill}
            stroke={color}
          />
          <path
            d="M19 22.25H17C15.8791 22.25 15.0854 21.9433 14.5711 21.4289C14.0567 20.9146 13.75 20.1209 13.75 19V17C13.75 15.8791 14.0567 15.0854 14.5711 14.5711C15.0854 14.0567 15.8791 13.75 17 13.75H19C20.1209 13.75 20.9146 14.0567 21.4289 14.5711C21.9433 15.0854 22.25 15.8791 22.25 17V19C22.25 20.1209 21.9433 20.9146 21.4289 21.4289C20.9146 21.9433 20.1209 22.25 19 22.25ZM17 14.25C16.1535 14.25 15.4305 14.4274 14.9289 14.9289C14.4274 15.4305 14.25 16.1535 14.25 17V19C14.25 19.8465 14.4274 20.5695 14.9289 21.0711C15.4305 21.5726 16.1535 21.75 17 21.75H19C19.8465 21.75 20.5695 21.5726 21.0711 21.0711C21.5726 20.5695 21.75 19.8465 21.75 19V17C21.75 16.1535 21.5726 15.4305 21.0711 14.9289C20.5695 14.4274 19.8465 14.25 19 14.25H17Z"
            fill={fill}
            stroke={color}
          />
          <path
            d="M7 22.25H5C3.87908 22.25 3.08544 21.9433 2.57105 21.4289C2.05667 20.9146 1.75 20.1209 1.75 19V17C1.75 15.8791 2.05667 15.0854 2.57105 14.5711C3.08544 14.0567 3.87908 13.75 5 13.75H7C8.12092 13.75 8.91456 14.0567 9.42895 14.5711C9.94333 15.0854 10.25 15.8791 10.25 17V19C10.25 20.1209 9.94333 20.9146 9.42895 21.4289C8.91456 21.9433 8.12092 22.25 7 22.25ZM5 14.25C4.15353 14.25 3.43049 14.4274 2.92895 14.9289C2.4274 15.4305 2.25 16.1535 2.25 17V19C2.25 19.8465 2.4274 20.5695 2.92895 21.0711C3.43049 21.5726 4.15353 21.75 5 21.75H7C7.84647 21.75 8.56951 21.5726 9.07105 21.0711C9.5726 20.5695 9.75 19.8465 9.75 19V17C9.75 16.1535 9.5726 15.4305 9.07105 14.9289C8.56951 14.4274 7.84647 14.25 7 14.25H5Z"
            fill={fill}
            stroke={color}
          />
        </svg>
      );
    case "profile":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 25 25"
          fill={fill}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.91 11.37C12.81 11.36 12.69 11.36 12.58 11.37C10.2 11.29 8.31 9.34 8.31 6.94C8.31 4.49 10.29 2.5 12.75 2.5C15.2 2.5 17.19 4.49 17.19 6.94C17.18 9.34 15.29 11.29 12.91 11.37Z"
            stroke={color}
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M7.91 15.06C5.49 16.68 5.49 19.32 7.91 20.93C10.66 22.77 15.17 22.77 17.92 20.93C20.34 19.31 20.34 16.67 17.92 15.06C15.18 13.23 10.67 13.23 7.91 15.06Z"
            stroke={color}
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      );
    case "category_fill":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.24 2H5.34C3.15 2 2 3.15 2 5.33V7.23C2 9.41 3.15 10.56 5.33 10.56H7.23C9.41 10.56 10.56 9.41 10.56 7.23V5.33C10.57 3.15 9.42 2 7.24 2Z"
            fill="#1E1919"
          />
          <path
            d="M18.67 2H16.77C14.59 2 13.44 3.15 13.44 5.33V7.23C13.44 9.41 14.59 10.56 16.77 10.56H18.67C20.85 10.56 22 9.41 22 7.23V5.33C22 3.15 20.85 2 18.67 2Z"
            fill="#1E1919"
          />
          <path
            d="M18.67 13.43H16.77C14.59 13.43 13.44 14.58 13.44 16.76V18.66C13.44 20.84 14.59 21.99 16.77 21.99H18.67C20.85 21.99 22 20.84 22 18.66V16.76C22 14.58 20.85 13.43 18.67 13.43Z"
            fill="#292D32"
          />
          <path
            d="M7.24 13.43H5.34C3.15 13.43 2 14.58 2 16.76V18.66C2 20.85 3.15 22 5.33 22H7.23C9.41 22 10.56 20.85 10.56 18.67V16.77C10.57 14.58 9.42 13.43 7.24 13.43Z"
            fill="#292D32"
          />
        </svg>
      );
    case "profile":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 25 25"
          fill={fill}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.91 11.37C12.81 11.36 12.69 11.36 12.58 11.37C10.2 11.29 8.31 9.34 8.31 6.94C8.31 4.49 10.29 2.5 12.75 2.5C15.2 2.5 17.19 4.49 17.19 6.94C17.18 9.34 15.29 11.29 12.91 11.37Z"
            stroke={color}
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M7.91 15.06C5.49 16.68 5.49 19.32 7.91 20.93C10.66 22.77 15.17 22.77 17.92 20.93C20.34 19.31 20.34 16.67 17.92 15.06C15.18 13.23 10.67 13.23 7.91 15.06Z"
            stroke={color}
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      );
    case "shop":
      return (
        <svg
          width="25"
          height="24"
          viewBox="0 0 25 24"
          fill={fill}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M22.03 15.71L22.03 15.711C22.0349 18.1183 21.52 19.718 20.5138 20.7254C19.5074 21.7329 17.9075 22.25 15.5 22.25H10.1C7.68734 22.25 6.08756 21.7328 5.08126 20.7254C4.07485 19.7179 3.56001 18.1179 3.56001 15.71V11.22C3.56001 11.0861 3.67616 10.97 3.81001 10.97C3.94387 10.97 4.06001 11.0861 4.06001 11.22V15.71C4.06001 17.7899 4.42342 19.348 5.44271 20.3673C6.46199 21.3866 8.02014 21.75 10.1 21.75H15.49C17.5699 21.75 19.128 21.3866 20.1473 20.3673C21.1666 19.348 21.53 17.7899 21.53 15.71V11.22C21.53 11.0861 21.6462 10.97 21.78 10.97C21.9139 10.97 22.03 11.0861 22.03 11.22L22.03 15.71Z"
            fill={fill}
            stroke={color}
          />
          <path
            d="M11.15 2.25H10.6974L10.6525 2.70033L10.0527 8.70804C10.0527 8.70844 10.0526 8.70883 10.0526 8.70923C9.96923 9.51015 10.2077 10.2837 10.7299 10.8562C11.2663 11.4489 12.0484 11.725 12.8 11.725C13.5519 11.725 14.3344 11.4486 14.8709 10.8554L14.8728 10.8532C15.3903 10.2741 15.6312 9.50303 15.5474 8.70881L14.9475 2.70033L14.9026 2.25H14.45H11.15ZM12.8 12.25C11.834 12.25 10.9719 11.8745 10.3619 11.1958C9.74954 10.5144 9.46101 9.62532 9.55752 8.6599C9.55752 8.65985 9.55753 8.6598 9.55753 8.65975L10.2273 1.98234C10.2273 1.98204 10.2273 1.98173 10.2274 1.98143C10.2418 1.84869 10.3538 1.75 10.48 1.75H15.15C15.2816 1.75 15.3884 1.84399 15.4026 1.98062C15.4026 1.98075 15.4026 1.98088 15.4026 1.98101L16.0725 8.65975C16.0725 8.6598 16.0725 8.65985 16.0725 8.6599C16.1688 9.62351 15.8816 10.5111 15.2716 11.1919C14.628 11.8769 13.7623 12.25 12.8 12.25Z"
            fill={fill}
            stroke={color}
          />
          <path
            d="M22.6625 8.33011L22.6626 8.33059C22.7688 9.37471 22.451 10.353 21.7795 11.0943C21.1079 11.8357 20.1644 12.25 19.11 12.25C17.338 12.25 15.7416 10.8056 15.5574 9.03928C15.5574 9.03895 15.5574 9.03863 15.5573 9.0383L14.8578 2.0326C14.8577 2.03232 14.8577 2.03205 14.8577 2.03177C14.8514 1.96322 14.8742 1.88881 14.9263 1.82925C14.9688 1.78067 15.0303 1.75 15.11 1.75H18.16C19.568 1.75 20.5021 2.04531 21.1343 2.61418C21.7685 3.1848 22.1853 4.10806 22.3834 5.55878L22.6625 8.33011ZM15.94 2.25H15.3874L15.4425 2.79983L16.0625 8.98983L16.0625 8.98983L16.0627 8.99172C16.2188 10.493 17.5905 11.75 19.11 11.75C20.0019 11.75 20.8175 11.4072 21.4071 10.7694L21.4072 10.7694L21.4106 10.7656C21.9932 10.1223 22.2495 9.27012 22.1679 8.38414L22.1679 8.38414L22.1674 8.37935L21.8874 5.62935L21.8866 5.62068L21.8854 5.61205C21.7276 4.46184 21.4498 3.5734 20.8163 2.99753C20.1769 2.41624 19.2833 2.25 18.16 2.25H15.94Z"
            fill={fill}
            stroke={color}
          />
          <path
            d="M2.88745 8.33059L2.88762 8.32886L3.15665 5.58866C3.35983 4.12236 3.77942 3.19154 4.41516 2.61729C5.04846 2.04525 5.98213 1.75 7.39001 1.75H10.44C10.5033 1.75 10.5738 1.77643 10.6352 1.84197C10.6759 1.88536 10.7001 1.94815 10.6923 2.03173C10.6923 2.03202 10.6923 2.03231 10.6923 2.03259L9.99269 9.0383C9.99265 9.03863 9.99262 9.03897 9.99258 9.03931C9.80841 10.8056 8.21206 12.25 6.44001 12.25C5.38567 12.25 4.44214 11.8357 3.77057 11.0943C3.09901 10.353 2.78126 9.37471 2.88745 8.33059ZM3.65482 5.6308L3.65343 5.64077L3.65244 5.65079L3.38259 8.37929C3.28883 9.27411 3.56028 10.1262 4.13941 10.7656C4.72156 11.4084 5.54017 11.75 6.44001 11.75C7.95596 11.75 9.34233 10.4961 9.48762 8.98884C9.48765 8.98849 9.48769 8.98813 9.48772 8.98778L10.1075 2.79983L10.1626 2.25H9.61001H7.39001C6.2679 2.25 5.37353 2.41331 4.73238 2.99632C4.09778 3.57337 3.81747 4.46686 3.65482 5.6308Z"
            fill={fill}
            stroke={color}
          />
          <path
            d="M15.3 22.75H10.3C9.89001 22.75 9.55001 22.41 9.55001 22V19.5C9.55001 17.4 10.7 16.25 12.8 16.25C14.9 16.25 16.05 17.4 16.05 19.5V22C16.05 22.41 15.71 22.75 15.3 22.75ZM11.05 21.25H14.55V19.5C14.55 18.24 14.06 17.75 12.8 17.75C11.54 17.75 11.05 18.24 11.05 19.5V21.25Z"
            fill={fill}
          />
        </svg>
      );
    case "shop_fill":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M22.36 8.27L22.07 5.5C21.65 2.48 20.28 1.25 17.35 1.25H14.99H13.51H10.47H8.99H6.59C3.65 1.25 2.29 2.48 1.86 5.53L1.59 8.28C1.49 9.35 1.78 10.39 2.41 11.2C3.17 12.19 4.34 12.75 5.64 12.75C6.9 12.75 8.11 12.12 8.87 11.11C9.55 12.12 10.71 12.75 12 12.75C13.29 12.75 14.42 12.15 15.11 11.15C15.88 12.14 17.07 12.75 18.31 12.75C19.64 12.75 20.84 12.16 21.59 11.12C22.19 10.32 22.46 9.31 22.36 8.27Z"
            fill="#1E1919"
          />
          <path
            d="M11.35 16.66C10.08 16.79 9.12 17.87 9.12 19.15V21.89C9.12 22.16 9.34 22.38 9.61 22.38H14.38C14.65 22.38 14.87 22.16 14.87 21.89V19.5C14.88 17.41 13.65 16.42 11.35 16.66Z"
            fill="#1E1919"
          />
          <path
            d="M21.37 14.4V17.38C21.37 20.14 19.13 22.38 16.37 22.38C16.1 22.38 15.88 22.16 15.88 21.89V19.5C15.88 18.22 15.49 17.22 14.73 16.54C14.06 15.93 13.15 15.63 12.02 15.63C11.77 15.63 11.52 15.64 11.25 15.67C9.47 15.85 8.12 17.35 8.12 19.15V21.89C8.12 22.16 7.9 22.38 7.63 22.38C4.87 22.38 2.63 20.14 2.63 17.38V14.42C2.63 13.72 3.32 13.25 3.97 13.48C4.24 13.57 4.51 13.64 4.79 13.68C4.91 13.7 5.04 13.72 5.16 13.72C5.32 13.74 5.48 13.75 5.64 13.75C6.8 13.75 7.94 13.32 8.84 12.58C9.7 13.32 10.82 13.75 12 13.75C13.19 13.75 14.29 13.34 15.15 12.6C16.05 13.33 17.17 13.75 18.31 13.75C18.49 13.75 18.67 13.74 18.84 13.72C18.96 13.71 19.07 13.7 19.18 13.68C19.49 13.64 19.77 13.55 20.05 13.46C20.7 13.24 21.37 13.72 21.37 14.4Z"
            fill="#292D32"
          />
        </svg>
      );
    case "line":
      return (
        <svg
          width="116"
          height="6"
          viewBox="0 0 116 6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0.5 3H115.5" stroke="#C2BDB6" stroke-width="5" />
        </svg>
      );
    case "frame":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 25"
          fill={fill}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17.08 14.65C14.29 12.79 9.73999 12.79 6.92999 14.65C5.65999 15.5 4.95999 16.65 4.95999 17.88C4.95999 19.11 5.65999 20.25 6.91999 21.09C8.31999 22.03 10.16 22.5 12 22.5C13.84 22.5 15.68 22.03 17.08 21.09C18.34 20.24 19.04 19.1 19.04 17.86C19.03 16.63 18.34 15.49 17.08 14.65Z"
            stroke={color}
          />

          <path
            d="M12 2.5C9.38 2.5 7.25 4.63 7.25 7.25C7.25 9.82 9.26 11.9 11.88 11.99C11.96 11.98 12.04 11.98 12.1 11.99C12.12 11.99 12.13 11.99 12.15 11.99C12.16 11.99 12.16 11.99 12.17 11.99C14.73 11.9 16.74 9.82 16.75 7.25C16.75 4.63 14.62 2.5 12 2.5Z"
            stroke={color}
          />
        </svg>
      );
    case "frame_fill":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2C9.38 2 7.25 4.13 7.25 6.75C7.25 9.32 9.26 11.4 11.88 11.49C11.96 11.48 12.04 11.48 12.1 11.49C12.12 11.49 12.13 11.49 12.15 11.49C12.16 11.49 12.16 11.49 12.17 11.49C14.73 11.4 16.74 9.32 16.75 6.75C16.75 4.13 14.62 2 12 2Z"
            fill="#292D32"
          />
          <path
            d="M17.08 14.15C14.29 12.29 9.74001 12.29 6.93001 14.15C5.66001 15 4.96001 16.15 4.96001 17.38C4.96001 18.61 5.66001 19.75 6.92001 20.59C8.32001 21.53 10.16 22 12 22C13.84 22 15.68 21.53 17.08 20.59C18.34 19.74 19.04 18.6 19.04 17.36C19.03 16.13 18.34 14.99 17.08 14.15Z"
            fill="#292D32"
          />
        </svg>
      );
    case "navigate":
      return (
        <svg
          width="116"
          height="6"
          viewBox="0 0 116 6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clip-path="url(#clip0_9871_255)">
            <path d="M0.5 3H115.5" stroke="#C2BDB6" stroke-width="5" />
          </g>
          <defs>
            <clipPath id="clip0_9871_255">
              <path
                d="M0.5 5.5C0.5 2.73858 2.73858 0.5 5.5 0.5H110.5C113.261 0.5 115.5 2.73858 115.5 5.5H0.5Z"
                fill="white"
              />
            </clipPath>
          </defs>
        </svg>
      );
    case "headphone":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.45999 18.99V16.07C5.45999 15.1 6.21999 14.23 7.29999 14.23C8.26999 14.23 9.13999 14.99 9.13999 16.07V18.88C9.13999 20.83 7.51999 22.45 5.56999 22.45C3.61999 22.45 1.99999 20.82 1.99999 18.88V12.72C1.88999 7.09999 6.32999 2.54999 11.95 2.54999C17.57 2.54999 22 7.09999 22 12.61V18.77C22 20.72 20.38 22.34 18.43 22.34C16.48 22.34 14.86 20.72 14.86 18.77V15.96C14.86 14.99 15.62 14.12 16.7 14.12C17.67 14.12 18.54 14.88 18.54 15.96V18.99"
            stroke={color}
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      );
    case "headphone_fill":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2.75 18.65C2.34 18.65 2 18.31 2 17.9V12.2C1.95 9.48999 2.96 6.92999 4.84 5.00999C6.72 3.09999 9.24 2.04999 11.95 2.04999C17.49 2.04999 22 6.55999 22 12.1V17.8C22 18.21 21.66 18.55 21.25 18.55C20.84 18.55 20.5 18.21 20.5 17.8V12.1C20.5 7.38999 16.67 3.54999 11.95 3.54999C9.64 3.54999 7.5 4.43999 5.91 6.05999C4.31 7.68999 3.46 9.85999 3.5 12.18V17.89C3.5 18.31 3.17 18.65 2.75 18.65Z"
            fill="#1E1919"
          />
          <path
            d="M5.94 12.45H5.81C3.71 12.45 2 14.16 2 16.26V18.14C2 20.24 3.71 21.95 5.81 21.95H5.94C8.04 21.95 9.75 20.24 9.75 18.14V16.26C9.75 14.16 8.04 12.45 5.94 12.45Z"
            fill="#1E1919"
          />
          <path
            d="M18.19 12.45H18.06C15.96 12.45 14.25 14.16 14.25 16.26V18.14C14.25 20.24 15.96 21.95 18.06 21.95H18.19C20.29 21.95 22 20.24 22 18.14V16.26C22 14.16 20.29 12.45 18.19 12.45Z"
            fill="#292D32"
          />
        </svg>
      );
    case "shopping-cart":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 25"
          fill={fill}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 2.5H3.74001C4.82001 2.5 5.67 3.43 5.58 4.5L4.75 14.46C4.61 16.09 5.89999 17.49 7.53999 17.49H18.19C19.63 17.49 20.89 16.31 21 14.88L21.54 7.38C21.66 5.72 20.4 4.37 18.73 4.37H5.82001"
            stroke={color}
            stroke-width="1.5"
            stroke-miterlimit="10"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M16.25 22.5C16.9404 22.5 17.5 21.9404 17.5 21.25C17.5 20.5596 16.9404 20 16.25 20C15.5596 20 15 20.5596 15 21.25C15 21.9404 15.5596 22.5 16.25 22.5Z"
            stroke={color}
            stroke-width="1.5"
            stroke-miterlimit="10"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M8.25 22.5C8.94036 22.5 9.5 21.9404 9.5 21.25C9.5 20.5596 8.94036 20 8.25 20C7.55964 20 7 20.5596 7 21.25C7 21.9404 7.55964 22.5 8.25 22.5Z"
            stroke={color}
            stroke-width="1.5"
            stroke-miterlimit="10"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M9 8.5H21"
            stroke={color}
            stroke-width="1.5"
            stroke-miterlimit="10"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      );
    case "bale":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
        >
          <rect y="0.608429" width={size} height={size} fill="url(#pattern0)" />
          <defs>
            <pattern
              id="pattern0"
              patternContentUnits="objectBoundingBox"
              width="1"
              height="1"
            >
              <use
                xlinkHref="#image0_5319_32410"
                transform="scale(0.00390625)"
              />
            </pattern>
            <image
              id="image0_5319_32410"
              width="256"
              height="256"
              xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABccqhmAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAydpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDkuMC1jMDAxIDc5LmMwMjA0YjJkZWYsIDIwMjMvMDIvMDItMTI6MTQ6MjQgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bXA6Q3JlYXRvclRvb2w9IkFkb2JlIFBob3Rvc2hvcCAyNC41IChXaW5kb3dzKSIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDo2N0IyRjBFRTBGNjYxMUVFOEFEQUQzNkU2MDcxNENEMiIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDo2N0IyRjBFRjBGNjYxMUVFOEFEQUQzNkU2MDcxNENEMiI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjY3QjJGMEVDMEY2NjExRUU4QURBRDM2RTYwNzE0Q0QyIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjY3QjJGMEVEMEY2NjExRUU4QURBRDM2RTYwNzE0Q0QyIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+TKX6OgAAGYBJREFUeNrsnQt4VdWVx9e9BAgk4RVeBcorhNcIU8QXKi3DiJTSQlvaGZnOKOBr/HREW5nitKM4rY/SduxDRIp8jBSFKVVqnQxfgdIACggGvuEpIK+QxCQYXiEhIHhnr3v3MSfXc2/uuTnnnrP3+f++b5kHMbn3nPP/77XW3vucUOGEzWRBSETE9PkIEZPk1wVxP3tExAci3hNxwvT/kOl3gNQJxX3d3DHMFtFDREcReSJ6iuhm8XPX2ngNFSIq4753Sn7k79eKKBdxupnXF7L4Hq4JH5GVRPx8YU0WMVHEGCn8dhY/f1FEnYhdIv4s4vfSFGAE9sWe6Fjli8iV5+sLUuAs9KHy3weI6C4/7yo/ton7HW0ceL1VUvwkxf9/cYaxR0SZ6WcbHDA44OYFGJcBGOJnsX9fxDdMF1Sq7BWxXMTLImosMgqIPvnFz8Y7WESh/Jqzr+tFDDcJPNen780wiNNyEDgkTaFSGkOpxXuGIfjEAAyRjhbxrIgJLfzd60QsElEkR4KgZgPJLnD+ty4ieou4WabpHUTc6HOh2+GCzBCPysGhQprCewmyhBDMIPMlgCH+aSLmibjGgd/NBjJKxGoRT8f1ByIBEn4kyQg/UR7rrqYRXzdyZfSQpaRhCvtlhrhdDhacOey2MEiYgcsZgCHIkSJedUj8VmXBvABkA1YXLAs+R9brt0pT/JKs4UFj6cBlw9sidorYIsuHBphBZjIAbjI95JL4Sf7e38rewAvS6XXJBhJdmP1EXCdr+Nsp1qiD6K3pIWOY/JpnlQ6L+KMsF96nxn4SEZrLjmcA35TizM7A34xvEqp6Mq1ed75ppJ8K0TvWP9ggYpPMDPZQ0ylqZAUtNAC+aFdQy5t+dlmsaDYQskjxuaafBNG7DmcGfxHxJ2q67gRZQQtKgHEixnrwt+8V0Z/UmSkwDCoSl+JPlMewEJeT6wySMYViswprKdZALDH1C2AENg1gYoZSfyvMMwVGNhDyUTZgvpgi8uu+crS/kxq72sCbngEff+6vHBfxuohiarr2BEaQQgmw1oP0P1FvYJ48kV6XBPEXj3k59FQI37f9Al7Uwo3DNRblAYwgQQbwOZ+8Fp4peEmmeF41CK3qe14YdRfSfN+TKw16rCwReH3BUmpcfYiMIEEGcFzWs36C67rHZW2XKQcPxQl/Mup75TMCnjFYRrHZg90oDawzAD8yQWYmmZguNDf3MOLrlRGMkaUbG8FamRFgx6oCBmCUBI9RbGOSG0uJzReAUeM/BOFrbQS3y4xgDYwgRqv8glmPiI+dfPr62ssR+TYR1SKOibhC1tto7QjfbCJc/twv4jmZeeRDM1rC26E/Lw2ezaBBXlP1cUYAA/AhvNd9uDSE9+VJC6Vx0szCz5ep/o9EzITwA2UEnOF9hRpvbmMeWAJlBFkKvVYuCZ6UJ83uCsL4dJ+XPnOD717oIdClwXSK3WCFM4I3SK89KlplAAatZUkw1kZJEJ/uzxcxh7xZ/Qj8RzdZFrARnA1aWRBW9HUbawZmy9Q9YpG+mWt97u7zvQ5WyFG/K657EAc3CheI+LWIW0zXjtYmoFoGYIb7Adwc7Eyxjm6VhfCNUf9ZOeoPwXUOmikLRkgzuCozzHT7TcgAMgSP6K/KET5+Tp+/9z8Y9YFN+L4EPzVlAxFdswGVMwAzPEswXp4gniXoJWKWiGcotuMQALu0icsGeK+KdjMFWRqdMB7heS5/qvy6EKM+cCgbWEixG7bqdjcrrQzAADv1gFulZh8RS6jp/SsiMAAAgsEkmQnw1OEqatyjoqwJhHFOAbAF34jEaBD2I+spaBgAABpjrCLkdSVKzxLAAABIH+438c1tebo5W0UTgAEA0DJ4loA3lM1Q0QRgAAA4YwLzRPyKmi5NhwEAEBC4OchThbzsvJ8qJgADAMBZDBMYqYIJwAAAcB6eIXhOBROAAQDgDpOkCdziZxOAAQDgrgn8wM8mAAMAIMAmAAMAIMAmgM1AAGTOBJi51PgQXM83ESEDACCzJuCr2QEYAAABNgEYAADemACXAp6vGEQPAABvmC4//gt5eGMRZAAAeGsCvGzYs12EMAAAvIX3DswwiT8EAwAgWDxMsedVRjJtAjAAALzHuKnILZnuA4QpoM9FB8CHJsA3G83ozECYAvIYZAAUgO8xyEuGM3ZXIWQAAPiLKRSbGsxIUxA9AAD8Bd9a7J+paVMQJQAAATOBuykDy4VRAgDgT3i58EPk8iIhZAAA+BdeJDTX9HXIDQNABgCAf/k7cnF9AJqAAPgbXh/AU4OurA+AAQCgRj9gJrkwNQgDAECdUuBmp0sBGAAA6pQCDzpdCsAAAFCH6bIcQAkAQEC5U8QIp7IAGAAAasEbhowFQtRSE4ABAKAevGFoMjnQEIQBAKAevFdgGjmwbRh3BQZKctvN+dS1c2saMjCHBvdvH/1e9/y2lJfTimrrrlJ1zaXo9w4dr6eDR+voozMf0/otNTodgq+J2CTipZb8klDhhM0nxMe+uKSACqK/ZXQnunV0Z+rdvS1lZaU+8F25EqHy6kv0dsmZqCGsLKrU4ZAcoNiswAlK87biMADga3r3aEtjr+tMXxvfjUYN62BL9M2ZwZJVZbR111k6UdGg8iF6SsQ8GADQcsSfOa0XXT+io2t/g8XPRrD5vTNUXnVJ1SzgDkrzgaOt8gtmPSo+dsTlBvw06n93Vn+ac3d/+vznsl39W53ysuhvbupCrVuH6fyFK1R56rJqh6ubiGoR20RcJZsNQRgA8BWjhufRgnnDo2l/OJy5neojh+TRDSM70YeiNDh68qJqh41nBf4iosquAWAaEPgq5V/41HDq1yvbk7/Pf/dXPxxKd0zuqdqh430C30ynBIABAF/AomPxdenY2tPXwU3GJx4sUNEEeLfgCPl5CAYAlBI/i86JDn+ATcCcBaRsAjAAAPEnMIFHZvSLliWKZQF97ZQBMAAA8SeAy5Hv3zfAs55EmlnATPQAgO/51sQevha/AYt/xrTeKh3aG8jGHgEYAPBE/P8xe5DvxW/w95N6qlQKjBUxDhkAgPgd7AfwisQ+PZUoBXLJxk5BGACA+FOAlyMPHZijyssdL2IoMgAA8TsIZwGKwCsD76IUFgbBAADEnyIFfdtHlyorwjXUuMkvBAMAEH8L4WnBIQOUKQN4VeAklAAA4ncQvi+BInAz8IvUzNOFYQAA4rdZBigENwNHIwMAEL9DdMjJUmlNADcDJzTXA4AJAIg/Rfh98c1IFYJXBnZJVAaw+D/BZQsgfm25lpKsCcDoDyB+mwxRZ0GQuQwgslgTAAMAEL/+DKbY0mCKLwNgAADi15+ES4PRBAQQv/5wGTACPQAA8QeXKWSxQxAGACB+m/CjxRSkkGKrA5EBAIi/JfCDRhWEdzFdBwMAEH8LOH3uY6o5e1nFl859gIny8wgMAED8aXCktJ527a9V9eVzCZCNDABA/Gly6Hi9yi//emrcHBSCAQCI3wb8WPF3Ss6q/BYGieiJDABA/Gmw68B5Wr+lRvW30Q0GACD+NHhrwykd3sYUMt0kBAYAIP4UOFHRQJvfO6PDW+H1AD2QAQCI3wZLVpVRedUlHd4KrwfoY3yRhVPblGsG59I1hbnUPb9N9EEQnfKyKKd9qyY/U1d/lc7WXqGyygaqrrlMK4sqIX6N2bHnHBW/e0aXt2PsC3gHBhAner7hI9/zzc4z6rkzfPe3+9Cxk/W0Ydtp2nv4Au09dAHi1wRe+POzJcep8qNLOr0tvklI9JkBgTaAcTd2oa98qSt98frOtkRvhgXDD5Dk4N/HF8zqtdVUtPGUMkYA8Sc291/81wmVF/4kghcEtRXREEgD4BH/zq/3oq+O6+b4Rc9Gcve3e9M3bu9Or731Ib0hzIBLBYhfPV5ZXaFNeRdHRxF8W6OGVvkFs74rPukQhBParm2YvvXlHvTM9wpp1PAOFA67d9G3y25FN4zsGMsKzn5Mh324ggziT8yrwryXrCqnC/VXdXx7rPcNIk4GJgPIy8mif39wIH39tu4Z/btcGvz0XwdTQd92tPT1CqqtuwLxKyD+RSvKdKv7zfDoH10RGIhpwAF92tHP5w7OuPjNfYKH/rFv1IA65mVB/BC/H3oA0RWBWUEQ/48fHRR9vLPXGAb09MKjdK7Wm0zgjsk96YkHCyD+4IrfoKf2BsBpv1/EH28Czy06Fp0xgPghfo/gOwVna2sA3PDjlNtP4vfSBCD+5OJf+NrJ6KKuANGJewHa9gCmCpF5VfOnagJz7x+QkZ4AxA/xW8A3CM3V0gB4nv+RGf18/zrZBHiGwE0TgPgh/gTw8wI7amcAnPo//E99017Zl2l4ncAPHhjoyuuF+CH+ZsjTzgDGj8mPikoljHLASROA+CH+VNDKAHj0n/q33ZR87U72BCB+iD8F+PZgI7QygBu/0Em50d+qJ9CSTADiTy7+BctLIf5GemplALyzT3XYwJ57rDAtE4D4mxe/og/1QAnQHLzijzf46EA6JgDxJ4Y39UD8lvTSxgCGD8qNbrzRBTsmAPEnF/+S35dB/LpnALzbTjdSMQGIP7n4l75RDvEHwQD4/n06kswEIP7mxY+GX1L0WQnYu0dbbc+SlQlA/BC/A3TUqARor/WZMkyA1wlA/M3X/BB/auCuwIqZwIvzhtGoYR0g/iTiR80fQAPokBMML/Pj9maIX13wZCAA8cMA1Oe8T262CTIv/sW/g/iRAYDAij/Tt1aDAfiQI6X1OJsQP0jDAE7r8EY0eXIrgPgzSa02GYCfH78FIH6fcp4N4IIO7+RI6UWcTogfBLUHsP+DC3SiAlkAxA9sUKGNARwru0i79p/HKYX4QRAzAGbj9jM4oxA/SA3eLFHJBnBQl3e0YWsNygCIH6SY/ovYwwZQpss7unjpE3HRlOHUQvwgiCUA8+b6atqx5xzOrOLif2nlSYg/QwZQrdMb4ixg8e/K6cqVCM6uwuL36vHpASO6EKiGNFkNaFD87unoRQQgfpAQHvjPsQEc0vHdLf7vsqgRAIgfWPKRiKqw/ES7zhmXAs8uOoZZAYgfWFMuooENoEqGdvDioO89exAmAPGDz7KT/8MGoPU2ut0Ha2ECED9IgDENuA0mACD+wMAbAE8ZBsDzZdW6v2OYAMQPPoX7fofNGcAh0mRbMEwA4gfN8i7FmoCfGsARiq0HIJgAcIsXlpfSi69B/D6hzmwATGDWz8IEvBH/0tcrqBZ3b/YD71Os+R8yDIDTgT1BOgIwAYg/wFRSrPcXzQD4GVOsgm1BOwowAYg/oOLfYnxhLgFqgng0YAIQf8BoMJf7ZgPgmYAymACA+LWGZwCqrAzguIgDQT0qMAFnxc/dfojflxTLLIBL/0h8CVAd5CMDE3BO/Lgfg285Zf7CWAloPGx+W9CPDkwA4teYrSRXAFqVAMYPnIAJwAQgfi0ppcbp/oiVAXAf4BCOE0wA4teS9w3hx2cARhlQhzIAJgDxawnP/6+Tn4cSlQB8pR/AsYIJQPzaUUsW0/xWtwXnEmA3jhdMAOLXCr4DUJW5/k9kAPsoYPsCYAL2xc/beiF+pVhFjfP/lhmA0QcI5L4AmIA98dddvIoLQq36v9LqHxI9GQjTgTABiF8fNooosWMAxwnTgTABiF8XdpnS/0gyAzDKAH6ixh9x3GACEL/y8Mq/NYn+MVEGEJEZAB6tE3ATgPiVZ2eybD7Z04E3JXMOoL8JQPxaUJwo/U9kAJgNgAlA/HrQ5O4/djMAkhkAZgMCZgIQvzZslOl/KF0D4JuFvo3jGBwTYPHzk5Uhfi1Gf2PxD1ml/8kMwFwGLKMAPDQEJtAofn6yMlCeY7L+p5aUAAw/NGQrjqfeJgDxa8dais3ihRKN/s0ZgJEFsAGgGaixCUD8Wqb/65IJ304GwLxJaAZqaQIQv5a8RQmW/to1AMNBeDEBmoGamQDEryW88u9PlGTu324GYPwSNAM1MgGIX1v40d9Fqf5w2MYv3iRLAZCmCdz3w320Y4+3z2DlPfxP/PIDiF9flqU6+qdqAOYpwSJkAelzrOwi3fNv++gP6715/AJnIHPmH6KVRZUQv57wbJ2t5fut8gtmpfJzIRkVIm4UUYBjneYIfDVCm3acocpTl+ivh+VRu+xWGfm7xe+eph+/eJTeLjmDk6AvC+yk/3YMwDCBer6GRUwU0QbHOz2uChPYe/gCbd99ntq0CdOgvu0pHA65Nuo/9esjtPC1k1RedQkHX+/R/xcUu+9fyC0DYD5EFuAMVTWXad07NbTvgzq6+kmEuue3cSwj4F7DopVl9NKKk8JozkUzD6D96L861dr/U1EXTths548Yv3y6iN+IyMVxd46RQ/Jo+KAcGn9TFxo5NI865GRRVlZqZn763MdUW3eVdu0/T/+78SPaIUSP9fyBGv1ZkycyZQD5IlaImIBj7x6Tx3Wjgr7tqE/PbOqUl/WZfz9be4XKKhuoWmQS+0UWwTMNIJDMFTFffm4r1cuy+YeMGQF+kvBSEWOQBbhHUfEpHASQyui/kpo+5Ddlwmn+Uf5DawmbhADwmjfTSf1bYgDGH+Es4GeEdQEAeD36pz2FFG7BH+c/itWBAHgDL/n9OTVu0otk0gCMP8arA58n7BQEINPwlF9RS39JuIX/P2cBvFNwGc4HABmDd/y9QjbW/LthABHTR34x63BeAMgIxRTb79/i5aMtzQDMdw3iaUE0BAFwFx5on6ZmbvaZKQMwlwJck6AhCIC7LKIWTPu5YQBoCAKQGRZTrPHn2M4xpzIAoxTgugRrAwBwnr0iXnAq9XfaAMylwAqUAgA4znIRu51K/d0wAPMKQZQCADib+r/sxi92OgMwSoGdshQAADiT+tc4Pfq7YQBmI+BS4FWcPwDShpf7zjOl/r7PAMxZADvWk/LFAwDsw1m0uesfUcEAzCbAC4TmEGYFALALL/jhnX4NbonfTQMwCMk38jzOJwC2Uv+nyMEFP14YgHmvwC/RDwAgZfFz6r/Frbo/kxmAuR/wPPoBADTLajlgRtxM/TNlAGYTKJH9AKwPACBx3f84ObDN108GEN8PwFJhAD4Lz/c/Ri7N93ttAOZ05mVCUxCA+Lp/Hrmw1NdPGYD5IaNoCgIQ46LMil+nDDT9vDQAswlwmjObcBchAPHzdN98cnGxj58MIN4EHiDMDIDgin85ZbDj7xcDMJsArxScBRMAAYTFn9GOv58MwGwCmB4EQYIFz9t7f0IZ7vj7zQDMJrBWuiFMAOgu/s1S/Ee8Fr8fDMBsAitgAiAA4n/AL+L3iwEYwASA7uJ/3E/i95MBRGACIADiL/GT+JksHx0ooxQwTID5jYhcXEMA4te/BLDKBO5DJgA0qPl9KX4/GoBhApE4E8A6AaCa+H9LPmv4qWIA8SUBTxHOgQkAhWDx/8Tv4ve7AcSbAK8YxN4B4HcWkw+7/aoagNkESmRKhV2EwK9p/1wRD5MPVvilSpYiB9e8d2C2/N53cM0Bn8D37/tPim3pJVXEr0oGEG8C7K73iPgRYYYA+Ev8IZXEr5oBmE2A061nCAuGgLesk2Wp+WYeEZXeQFjBg242AZ4mnEZoDoLMcoZizb7p1PQ2XhHV3khY0RNgXjVYIk8ElwS42ShwG8447xVxPynU7NPNAIiaLhiqQUkAMlTvf0em/BHVxa+6AViVBC+gJAAupfw8xTdFxDukYLNPZwNIVhIgGwBOjPqc8s+PS/kjOry5sEYnKr4k4EeTYx8BaAlLRdypU8ofT5aGJ818ongJMS8eukvEo4StxSD1UZ/n9otNoz7pJn7dMoB4EyBqXD34JHoDIMVan0f9h+Wor13KH4QMIFk2wP2B2TKt64frHViM+kXUeKtu0lX4umcAibIBdvQnZDbAm4qwbgCUUqzD/w9y1G/QfdQPUgZglQ2QzATukW4/U8QE6CCQ6f4fRCyQ1wMFZdQPqgHEZwPGUuLtIiZRbKpnJHQRCJZK8w9Uug8DsM4GuEnIC4jWUGy2AP0B/ev8YlkOEmk4tQcDsJ8NGEbA/YE3RUyFEWgn/BUyaoKa7sMAUjOCEhkwAn2Ev0YaPIQPA0jJCPjznTJgBGpxTsQ+Kfy3qHE5OIQPA7BlBMbnRkbwiuwRsBkMJKwq9Bs8nfdnESvl+UKqnwKhwgmbcRSaOUZxF1CBiBtETKbY7EEXHCLfCH8Txbr6ED4yANd6BEdk8MrCZSJuRVbgaZq/VZZqEQgfGYAXGUG2iN4yG7hJGgJ6Be7ATb2DFJu/Lzal+RA+DMBzIzC+d62IMRS7ecRolAiOpfi8kWs7NXbzzecAwkcJ4HlpYHzPaBpyetpflgecGfQgrDS0O9Jzas9TeOUWtT1EDwPwlRHEX5w1MkpkmfBXMjO4VmYG6Bk0UmYa6Q/Ikf5ogmML0cMAlDODBlNmYPQMCmS/IIjZgdHEOyZij4j1Is7GpfcY7WEA2pqBeSaB/62viJtF5JsyhI6kTzPRPMJXizhETefqIXoYQCDNwPi3E9R0xRqXB52kIdwqv+4uM4U+5N/GoiH0Ovn5Til2FvrxFAUP0cMAAmMGiQzBvG6du99t5ddsAF1FDBYxTH6PDWGI/Jwzifam3+WUUZyWH+vlx1L58aAUOsna/ZAUep0p24l/nxA8DADYMARDSCEpvFL67MKXLjJjMLIGg8EyczCMwkwbEZebGc2rqbGZaVAj6/WzFiO6sY/C/LG59ws85P8FGACCZsMw3mvOkgAAAABJRU5ErkJggg=="
            />
          </defs>
        </svg>
      );
    case "airplay":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 18C5.988 17.998 5.976 17.995 5.963 17.993C4.809 17.774 3 16 3 12C3 8 3 4 12 4C21 4 21 7 21 12C21 17 19.192 17.773 18.038 17.993C18.025 17.995 18.013 17.998 18 18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 20L12 18L10 20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "alertCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.526 21 3 17.475 3 13.125V10.875C3 6.525 6.526 3 10.875 3H13.125C17.474 3 21 6.525 21 10.875V13.125C21 17.475 17.474 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 8V12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 16C13 16.553 12.552 17 12 17C11.448 17 11 16.553 11 16C11 15.447 11.448 15 12 15C12.552 15 13 15.447 13 16Z"
            fill="#333333"
          />
        </svg>
      );
    case "alongCenter":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 7H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 17H17"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 7H14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 12H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "alongLeft":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 7H14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 7H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 12H11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 17H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "alongRight":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 7H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 17H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 7H14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 12H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "anchor":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18.2228 13L19.9998 12C19.9998 16.35 16.8668 20 12.9998 20H10.9998C7.13376 20 3.99976 16.35 3.99976 12L5.77776 13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 8V20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M14 6C14 7.104 13.104 8 12 8C10.896 8 10 7.104 10 6C10 4.896 10.896 4 12 4C13.104 4 14 4.896 14 6Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "archive":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 11C4 11 4 10 4 8C4 6 4 5 12 5C20 5 20 6 20 8C20 10 20 11 12 11Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 11C18 18 18 19 12 19C6 19 6 18 6 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 14H13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrowDownCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.526 21 3 17.474 3 13.125V10.875C3 6.526 6.526 3 10.875 3H13.125C17.474 3 21 6.526 21 10.875V13.125C21 17.474 17.474 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 16V8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 13L12 16L15 13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrowDownLeft":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 16L16 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 12V16H13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrowDownRight":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 16L9 8.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 12V16H12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrowDown":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 6 8"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.13281 4.85616L3.13281 6.99805L5.13281 4.85616"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3.13281 1.00075L3.13281 6.93945"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrowLeftCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.526 21 3 17.474 3 13.125V10.875C3 6.52597 6.526 2.99997 10.875 2.99997H13.125C17.474 2.99997 21 6.52597 21 10.875V13.125C21 17.474 17.474 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 12H16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 8.99997L8 12L11 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrowLeft":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15.0469 19.9201L8.52687 13.4001C7.75687 12.6301 7.75687 11.3701 8.52687 10.6001L15.0469 4.08008"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrowRightCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.526 21 3 17.474 3 13.125V10.875C3 6.52597 6.526 2.99997 10.875 2.99997H13.125C17.474 2.99997 21 6.52597 21 10.875V13.125C21 17.474 17.474 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 12H8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 15L16 12L13 8.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrowRight":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 12H8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 15L16 12L13 8.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrowUpCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.526 21 3 17.474 3 13.125V10.875C3 6.52597 6.526 2.99997 10.875 2.99997H13.125C17.474 2.99997 21 6.52597 21 10.875V13.125C21 17.474 17.474 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 7.99997V16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 11L12 7.99997L9 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrowUpLeft":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 8.99997L16 16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 13V8.99997H13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrowUpRight":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 8.99997L9 16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 13V8.99997H12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrowUp":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 6 8"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.13281 3.14384L3.13281 1.00195L1.13281 3.14384"
            stroke="white"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3.13281 6.99925L3.13281 1.06055"
            stroke="white"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "award":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.625 14H11.375C8.959 14 7 12.041 7 9.62497V8.37497C7 5.95897 8.959 3.99997 11.375 3.99997H12.625C15.041 3.99997 17 5.95897 17 8.37497V9.62497C17 12.041 15.041 14 12.625 14Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 14V20L12 18L9 20V14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "batteryCharging":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 7.99997L9 12H12L9 16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 16C3.505 15.514 3 14.091 3 12C3 9.43397 3.72 8.26597 8 7.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 7.99997C17.476 8.48797 18 9.91497 18 12C18 14.556 17.231 15.729 13 16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 13V11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "battery":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10.5 16C4 16 3 15 3 12C3 8.99997 4 7.99997 10.5 7.99997C17 7.99997 18 8.99997 18 12C18 15 17 16 10.5 16Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 13V11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bellOff":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11 3.99997C9 3.99997 7 5.99997 7 8.37497V9.99997C7 13.375 5 14 5 15C5 16 7.25 17 12 17C16.75 17 19 16 19 15C19 14 17 12.625 17 9.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 20H13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 6.99997L19 2.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 2.99997L19 6.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bell":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M17 9.99997V8.37497C17 5.95897 15.041 3.99997 12.625 3.99997H11.375C8.959 3.99997 7 5.95897 7 8.37497V9.99997C7 13.375 5 14 5 15C5 16 7.25 17 12 17C16.75 17 19 16 19 15C19 14 17 12.625 17 9.99997Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 20H13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "block":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.525 21 3 17.475 3 13.125V10.875C3 6.52497 6.525 2.99997 10.875 2.99997H13.125C17.475 2.99997 21 6.52497 21 10.875V13.125C21 17.475 17.475 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.6904 18.6904L5.30945 5.30936"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bookClose":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 18V6.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 20V3.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 20H12C6 20 6 19.167 6 17.5C6 15.833 6 15 12 15H18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 6.99997C6 4.99997 6 3.99997 12 3.99997H18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bookOpen":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 6.99997V20C12 18.9 11.1 18 10 18H4V4.99997C4 3.99997 9 3.99997 9 3.99997C11 3.99997 12 4.99997 12 6.99997Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 6.99997V20C12 18.9 12.9 18 14 18H20V4.99997C20 3.99997 15 3.99997 15 3.99997C13 3.99997 12 4.99997 12 6.99997Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bookmarkCheck":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 12C17 18 16 20 16 20L11 17L6 20C6 20 5 18 5 12C5 5.99997 6.5 3.99997 11 3.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 6.99997L15 8.99997L19 4.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bookmarkOff":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 12C17 18 16 20 16 20L11 17L6 20C6 20 5 18 5 12C5 5.99997 6.5 3.99997 11 3.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 7.99997L19 3.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 3.99997L19 7.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bookmark":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M6 12C6 5.99997 7.5 3.99997 12 3.99997C16.5 3.99997 18 5.99997 18 12C18 18 17 20 17 20L12 17L7 20C7 20 6 18 6 12Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "box":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.99997L20 6.99997V17L12 21L4 17V6.99997L12 2.99997Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 6.99997L12 11L20 6.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 21V11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 4.99997L16 8.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 14L17 13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "briefCase":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.5 20C6 20 5 18.5 5 14C5 9.49997 6 7.99997 12.5 7.99997C19 7.99997 20 9.49997 20 14C20 18.5 19 20 12.5 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 4.99997H14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 8.99997V19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 8.99997V19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "calendarDots":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C5.066 20 4 18.125 4 12.5C4 6.87497 5.066 4.99997 12 4.99997C18.934 4.99997 20 6.87497 20 12.5C20 18.125 18.934 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 9.99997H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 2.99997V6.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 2.99997V6.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            stroke={color}
            clipRule="evenodd"
            d="M10 14C10 14.553 9.553 15 9 15C8.447 15 8 14.553 8 14C8 13.447 8.447 13 9 13C9.553 13 10 13.447 10 14Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            stroke={color}
            clipRule="evenodd"
            d="M13 14C13 14.553 12.553 15 12 15C11.447 15 11 14.553 11 14C11 13.447 11.447 13 12 13C12.553 13 13 13.447 13 14Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            stroke={color}
            clipRule="evenodd"
            d="M16 14C16 14.553 15.553 15 15 15C14.447 15 14 14.553 14 14C14 13.447 14.447 13 15 13C15.553 13 16 13.447 16 14Z"
            fill="#333333"
          />
        </svg>
      );
    case "calendar":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C5.066 20 4 18.125 4 12.5C4 6.87497 5.066 4.99997 12 4.99997C18.934 4.99997 20 6.87497 20 12.5C20 18.125 18.934 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 9.99997H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 2.99997V6.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 2.99997V6.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chartBar":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 20H20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 16V8.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 16V13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 16V3.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 16V9.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chartCircleSimple":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 20H20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8 14C8 15.104 7.104 16 6 16C4.896 16 4 15.104 4 14C4 12.896 4.896 12 6 12C7.104 12 8 12.896 8 14Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15 5.99997C15 7.10397 14.104 7.99997 13 7.99997C11.896 7.99997 11 7.10397 11 5.99997C11 4.89597 11.896 3.99997 13 3.99997C14.104 3.99997 15 4.89597 15 5.99997Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M20 12C20 13.104 19.104 14 18 14C16.896 14 16 13.104 16 12C16 10.896 16.896 9.99997 18 9.99997C19.104 9.99997 20 10.896 20 12Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16.7196 10.4697L14.2806 7.53067"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.6904 7.49997L7.30945 12.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chartCircles":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 3.99997V20H20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 8.99997C12 10.104 11.104 11 10 11C8.896 11 8 10.104 8 8.99997C8 7.89597 8.896 6.99997 10 6.99997C11.104 6.99997 12 7.89597 12 8.99997Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19 5.99997C19 7.10397 18.104 7.99997 17 7.99997C15.896 7.99997 15 7.10397 15 5.99997C15 4.89597 15.896 3.99997 17 3.99997C18.104 3.99997 19 4.89597 19 5.99997Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M20 13C20 14.104 19.104 15 18 15C16.896 15 16 14.104 16 13C16 11.896 16.896 11 18 11C19.104 11 20 11.896 20 13Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.1602 6.78998L11.8402 8.20998"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.7198 11.0195L17.2808 7.98047"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chartDots":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 3.99997V20H20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11 12C11 12.553 10.552 13 10 13C9.448 13 9 12.553 9 12C9 11.447 9.448 11 10 11C10.552 11 11 11.447 11 12Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 6.99997C12 7.55297 11.552 7.99997 11 7.99997C10.448 7.99997 10 7.55297 10 6.99997C10 6.44697 10.448 5.99997 11 5.99997C11.552 5.99997 12 6.44697 12 6.99997Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15 8.99997C15 9.55297 14.552 9.99997 14 9.99997C13.448 9.99997 13 9.55297 13 8.99997C13 8.44697 13.448 7.99997 14 7.99997C14.552 7.99997 15 8.44697 15 8.99997Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19 9.99997C19 10.553 18.552 11 18 11C17.448 11 17 10.553 17 9.99997C17 9.44697 17.448 8.99997 18 8.99997C18.552 8.99997 19 9.44697 19 9.99997Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M21 6.99997C21 7.55297 20.552 7.99997 20 7.99997C19.448 7.99997 19 7.55297 19 6.99997C19 6.44697 19.448 5.99997 20 5.99997C20.552 5.99997 21 6.44697 21 6.99997Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9 15C9 15.553 8.552 16 8 16C7.448 16 7 15.553 7 15C7 14.447 7.448 14 8 14C8.552 14 9 14.447 9 15Z"
            fill="#333333"
          />
        </svg>
      );
    case "chartLine":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 3.99997V20H20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 9.99997L11 6.99997L14 8.99997L17 15L20 9.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chartPie":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21 14C21 18 17 21 13.125 21H10.875C7 21 3 17 3 13.125V10.875C3 6.99997 6 2.99997 10 2.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 2.99997C18 2.99997 21 5.99997 21 11H13V2.99997Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chartStatDown":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 9.99997V14H16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 6.99997L11 11L14 7.99997L20 14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 3.99997V20H20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chartStatUp":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 11V6.99997H16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 14L11 9.99997L14 13L20 6.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 3.99997V20H20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chatCenter":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.3604 17.9404C5.75937 17.6204 5.00037 15.7404 5.00037 11.0004C5.00037 5.75037 5.92937 4.00037 12.0004 4.00037C18.0704 4.00037 19.0004 5.75037 19.0004 11.0004C19.0004 15.7404 18.2404 17.6204 13.6394 17.9404"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 11C10 11.553 9.553 12 9 12C8.447 12 8 11.553 8 11C8 10.447 8.447 9.99997 9 9.99997C9.553 9.99997 10 10.447 10 11Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 11C13 11.553 12.553 12 12 12C11.447 12 11 11.553 11 11C11 10.447 11.447 9.99997 12 9.99997C12.553 9.99997 13 10.447 13 11Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 11C16 11.553 15.553 12 15 12C14.447 12 14 11.553 14 11C14 10.447 14.447 9.99997 15 9.99997C15.553 9.99997 16 10.447 16 11Z"
            fill="#333333"
          />
          <path
            d="M10.3496 17.9404H10.3606L11.9996 20.0004L13.6396 17.9404H13.6506"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chatLeft":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 11C10 11.553 9.552 12 9 12C8.448 12 8 11.553 8 11C8 10.447 8.448 9.99997 9 9.99997C9.552 9.99997 10 10.447 10 11Z"
            fill={color}
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 11C13 11.553 12.552 12 12 12C11.448 12 11 11.553 11 11C11 10.447 11.448 9.99997 12 9.99997C12.552 9.99997 13 10.447 13 11Z"
            fill={color}
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 11C16 11.553 15.552 12 15 12C14.448 12 14 11.553 14 11C14 10.447 14.448 9.99997 15 9.99997C15.552 9.99997 16 10.447 16 11Z"
            fill={color}
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8 18H12C18.93 18 20 16.25 20 11C20 5.74997 18.93 3.99997 12 3.99997C5.07 3.99997 4 5.74997 4 11V20L8 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "checkCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.526 21 3 17.475 3 13.125V10.875C3 6.52497 6.526 2.99997 10.875 2.99997H13.125C17.474 2.99997 21 6.52497 21 10.875V13.125C21 17.475 17.474 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 12L11 15L16 8.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "check":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 12L11 15L16 8.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronBigDown":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 8.99997L12 15L19 8.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronBigLeft":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 4.99997L9 12L15 19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronBigRight":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 19L15 12L9 4.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronBigUp":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            //
            d="M19 15L12 8.99997L5 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronDoubleDown":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 7.99997L12 9.99997L14 7.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 14L12 16L14 14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronDoubleLeft":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 9.99997L14 12L16 14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 9.99997L8 12L10 14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronDoubleRight":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 14L16 12L14 9.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 14L10 12L8 9.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronDoubleUp":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 16L12 14L10 16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 9.99997L12 7.99997L10 9.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronDownCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.525 21 3 17.474 3 13.125V10.875C3 6.52597 6.525 2.99997 10.875 2.99997H13.125C17.475 2.99997 21 6.52597 21 10.875V13.125C21 17.474 17.475 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 11L12 14L15 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronDown":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 11L12 13L14 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronLeftCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.526 21 3 17.474 3 13.125V10.875C3 6.52597 6.526 2.99997 10.875 2.99997H13.125C17.474 2.99997 21 6.52597 21 10.875V13.125C21 17.474 17.474 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 8.99997L10 12L13 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronLeft":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M13 9.99997L11 12L13 14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronRightCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.526 21 3 17.474 3 13.125V10.875C3 6.52597 6.526 2.99997 10.875 2.99997H13.125C17.474 2.99997 21 6.52597 21 10.875V13.125C21 17.474 17.474 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 15L14 12L11 8.99997"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronRight":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11 14L13 12L11 10"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronUpCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.525 21 3 17.474 3 13.125V10.875C3 6.526 6.525 3 10.875 3H13.125C17.475 3 21 6.526 21 10.875V13.125C21 17.474 17.475 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 13L12 10L9 13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevronUp":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 13L12 11L10 13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "clipboardCheck":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16.1465 5.499C18.2215 6.277 19.0005 8.166 19.0005 12.5C19.0005 19 17.2505 20 12.0005 20C6.75049 20 5.00049 19 5.00049 12.5C5.00049 8.076 5.81049 6.2 7.98349 5.453"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8 5.5C8 3.333 9 3 12 3C15 3 16 3.333 16 5.5C16 7.667 15 8 12 8C9 8 8 7.667 8 5.5Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 13L11 15L15 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "clipboardOff":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 15L14 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 11L14 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16.1465 5.499C18.2215 6.277 19.0005 8.166 19.0005 12.5C19.0005 19 17.2505 20 12.0005 20C6.75049 20 5.00049 19 5.00049 12.5C5.00049 8.076 5.81049 6.2 7.98349 5.453"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8 5.5C8 3.333 9 3 12 3C15 3 16 3.333 16 5.5C16 7.667 15 8 12 8C9 8 8 7.667 8 5.5Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "clipboard":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16.1465 5.499C18.2215 6.277 19.0005 8.166 19.0005 12.5C19.0005 19 17.2505 20 12.0005 20C6.75049 20 5.00049 19 5.00049 12.5C5.00049 8.076 5.81049 6.2 7.98349 5.453"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8 5.5C8 3.333 9 3 12 3C15 3 16 3.333 16 5.5C16 7.667 15 8 12 8C9 8 8 7.667 8 5.5Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "closeCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 15L15 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 9L15 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.526 21 3 17.475 3 13.125V10.875C3 6.525 6.526 3 10.875 3H13.125C17.474 3 21 6.525 21 10.875V13.125C21 17.475 17.474 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "close":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 15L15 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 9L15 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "cloudDownload":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M13 21V13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 18L13 21L16 18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 15C5 15 4 13 4 9.5C4 6 6 4 9.5 4C13 4 15 5 15 7C20 7 21 8 21 11C21 14 20 15 18 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "cloudX":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11 18L15 14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 14L15 18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 16C5 16 4 14 4 10.5C4 7 6 5 9.5 5C13 5 15 6 15 8C20 8 21 9 21 12C21 15 20 16 18 16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "code":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 14L16 12L14 10"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 10L8 12L10 14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "coins":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 12.5C9 13.88 11.239 15 14 15C16.761 15 19 13.88 19 12.5M1 7.5C1 8.88 3.239 10 6 10C7.126 10 8.165 9.814 9 9.5M1 11C1 12.38 3.239 13.5 6 13.5C7.126 13.5 8.164 13.314 9 13M14 11C11.239 11 9 9.88 9 8.5C9 7.12 11.239 6 14 6C16.761 6 19 7.12 19 8.5C19 9.88 16.761 11 14 11Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M1 3.5V14.5C1 15.88 3.239 17 6 17C7.126 17 8.164 16.814 9 16.5M9 16.5V8.5M9 16.5C9 17.88 11.239 19 14 19C16.761 19 19 17.88 19 16.5V8.5M11 6.5V3.5"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 6C3.239 6 1 4.88 1 3.5C1 2.12 3.239 1 6 1C8.761 1 11 2.12 11 3.5C11 4.88 8.761 6 6 6Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "cpu":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 19C5.933 19 5 17.25 5 12C5 6.75 5.933 5 12 5C18.067 5 19 6.75 19 12C19 17.25 18.067 19 12 19Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 14C10.267 14 10 13.5 10 12C10 10.5 10.267 10 12 10C13.733 10 14 10.5 14 12C14 13.5 13.733 14 12 14Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 3V5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 3V5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 19V21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 19V21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 10H3"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 14H3"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 10H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 14H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "creditCard":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 19C4.2 19 3 17.25 3 12C3 6.75 4.2 5 12 5C19.8 5 21 6.75 21 12C21 17.25 19.8 19 12 19Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 9H20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 14H9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 14C13 14.553 12.552 15 12 15C11.448 15 11 14.553 11 14C11 13.447 11.448 13 12 13C12.552 13 13 13.447 13 14Z"
            fill={color}
          />
        </svg>
      );
    case "crosshair":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.526 21 3 17.475 3 13.125V10.875C3 6.525 6.526 3 10.875 3H13.125C17.474 3 21 6.525 21 10.875V13.125C21 17.475 17.474 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 3V6"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 12H18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 21V18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 12H6"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "crown":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.1592 20C6.09318 20 5.15918 19.375 5.15918 17.5C5.15918 15.625 6.09318 15 12.1592 15C18.2252 15 19.1592 15.625 19.1592 17.5C19.1592 19.375 18.2252 20 12.1592 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.6992 15.46C18.7692 12.43 20.9192 6 20.1592 6C19.1592 6 15.1592 9 15.1592 9C15.1592 9 13.1592 3 12.1592 3C11.1592 3 9.15922 9 9.15922 9C9.15922 9 5.15922 6 4.15922 6C3.39922 6 5.54922 12.43 6.61922 15.46"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.1592 11C13.1592 11.553 12.7122 12 12.1592 12C11.6062 12 11.1592 11.553 11.1592 11C11.1592 10.447 11.6062 10 12.1592 10C12.7122 10 13.1592 10.447 13.1592 11Z"
            fill="#333333"
          />
        </svg>
      );
    case "cube":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 3L20 7V17L12 21L4 17V7L12 3Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 7L12 11L20 7"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 21V11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "cup":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 21C5.5 21 4 19.5 4 15C4 10.5 5.5 9 10 9C14.5 9 16 10.5 16 15C16 19.5 14.5 21 10 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.2305 11.0303C18.7805 11.1603 20.0005 11.9693 20.0005 14.0003C20.0005 15.9003 18.9295 16.7303 15.8705 16.9403"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 3V6"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 4V6"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 5V6"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "database":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M20 6C20 7.657 16.418 9 12 9C7.582 9 4 7.657 4 6C4 4.343 7.582 3 12 3C16.418 3 20 4.343 20 6Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 12C20 13.66 16.42 15 12 15C7.58 15 4 13.66 4 12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 18C4 19.66 7.58 21 12 21C16.42 21 20 19.66 20 18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 6V18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 6V18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "dislike":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10.5 5C15.267 5 16 6.25 16 10C16 13.75 15.267 15 10.5 15C5.733 15 5 13.75 5 10C5 6.25 5.733 5 10.5 5Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M18 6C19.733 6 20 6.75 20 9C20 11.25 19.733 12 18 12C16.267 12 16 11.25 16 9C16 6.75 16.267 6 18 6Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 14C15 14 13 19 12 19C11.11 19 11.01 17.43 11.01 14.99"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "dollar":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 3V21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 8C16 6.343 14.657 5 13 5H11C9.343 5 8 6.343 8 8V9C8 10.657 9.343 12 11 12H13C14.657 12 16 13.343 16 15V16C16 17.657 14.657 19 13 19H11C9.343 19 8 17.657 8 16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "download":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 18.3306C8.9 18.3306 8.81 18.3106 8.71 18.2706C8.43 18.1606 8.25 17.8806 8.25 17.5806V11.5806C8.25 11.1706 8.59 10.8306 9 10.8306C9.41 10.8306 9.75 11.1706 9.75 11.5806V15.7706L10.47 15.0506C10.76 14.7606 11.24 14.7606 11.53 15.0506C11.82 15.3406 11.82 15.8206 11.53 16.1106L9.53 18.1106C9.39 18.2506 9.19 18.3306 9 18.3306Z"
            fill={color}
          />
          <path
            d="M9.00043 18.3305C8.81043 18.3305 8.62043 18.2605 8.47043 18.1105L6.47043 16.1105C6.18043 15.8205 6.18043 15.3405 6.47043 15.0505C6.76043 14.7605 7.24043 14.7605 7.53043 15.0505L9.53043 17.0505C9.82043 17.3405 9.82043 17.8205 9.53043 18.1105C9.38043 18.2605 9.19043 18.3305 9.00043 18.3305Z"
            fill={color}
          />
          <path
            d="M15 23.3306H9C3.57 23.3306 1.25 21.0106 1.25 15.5806V9.58057C1.25 4.15057 3.57 1.83057 9 1.83057H14C14.41 1.83057 14.75 2.17057 14.75 2.58057C14.75 2.99057 14.41 3.33057 14 3.33057H9C4.39 3.33057 2.75 4.97057 2.75 9.58057V15.5806C2.75 20.1906 4.39 21.8306 9 21.8306H15C19.61 21.8306 21.25 20.1906 21.25 15.5806V10.5806C21.25 10.1706 21.59 9.83057 22 9.83057C22.41 9.83057 22.75 10.1706 22.75 10.5806V15.5806C22.75 21.0106 20.43 23.3306 15 23.3306Z"
            fill={color}
          />
          <path
            d="M22 11.3306H18C14.58 11.3306 13.25 10.0006 13.25 6.58055V2.58056C13.25 2.28056 13.43 2.00056 13.71 1.89056C13.99 1.77056 14.31 1.84056 14.53 2.05056L22.53 10.0506C22.74 10.2606 22.81 10.5906 22.69 10.8706C22.57 11.1506 22.3 11.3306 22 11.3306ZM14.75 4.39056V6.58055C14.75 9.16055 15.42 9.83055 18 9.83055H20.19L14.75 4.39056Z"
            fill={color}
          />
        </svg>
      );
    case "edit1":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8.49998 14.5868C7.27398 13.3608 8.61798 11.6408 11.958 8.2998C15.3 4.9588 16.274 4.3608 17.5 5.5868C18.726 6.8128 18.128 7.7868 14.787 11.1278C11.446 14.4698 9.72598 15.8128 8.49998 14.5868Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M6.70701 17.7938C6.31601 18.1848 5.68401 18.1848 5.29301 17.7938C4.90201 17.4028 4.90201 16.7708 5.29301 16.3798C5.68401 15.9888 6.31601 15.9888 6.70701 16.3798C7.09801 16.7708 7.09801 17.4028 6.70701 17.7938Z"
            fill="#333333"
          />
          <path
            d="M9.64795 10.7343L12.3519 13.4393"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "edit2":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8.49998 14.5868C7.27398 13.3608 8.61798 11.6408 11.958 8.2998C15.3 4.9588 16.274 4.3608 17.5 5.5868C18.726 6.8128 18.128 7.7868 14.787 11.1278C11.446 14.4698 9.72598 15.8128 8.49998 14.5868Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M6.70701 17.7938C6.31601 18.1848 5.68401 18.1848 5.29301 17.7938C4.90201 17.4028 4.90201 16.7708 5.29301 16.3798C5.68401 15.9888 6.31601 15.9888 6.70701 16.3798C7.09801 16.7708 7.09801 17.4028 6.70701 17.7938Z"
            fill="#333333"
          />
          <path
            d="M9.64795 10.7343L12.3519 13.4393"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 19.0868H18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "edit3":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 13.0657C20 18.6907 18.934 21 12 21C5.066 21 4 18.0657 4 13.0657C4 8.06571 5 6 11 6"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M14 11C12.954 9.954 12.216 8.784 15 6C17.784 3.216 18.954 3.954 20 5C21.046 6.046 21.784 7.216 19 10C16.216 12.784 15.046 12.046 14 11Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11.707 14.2727C11.316 14.6637 10.684 14.6637 10.293 14.2727C9.90201 13.8817 9.90201 13.2497 10.293 12.8587C10.684 12.4677 11.316 12.4677 11.707 12.8587C12.098 13.2497 12.098 13.8817 11.707 14.2727Z"
            fill={color}
          />
        </svg>
      );
    case "email":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 19C5.25 19 3 17.25 3 12C3 6.75 5.25 5 12 5C18.75 5 21 6.75 21 12C21 17.25 18.75 19 12 19Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.76953 7.3799C7.54053 10.7599 11.9995 12.9999 11.9995 12.9999C11.9995 12.9999 16.4595 10.7599 19.2305 7.3799"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "externalLink":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 13C20 18.625 18.934 20 12 20C5.066 20 4 18.125 4 12.5C4 6.875 5 5 11 5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 4L13 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 8V4H16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "eyeOff":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.47188 15.2799C9.28188 15.2799 9.09187 15.2099 8.94187 15.0599C8.12187 14.2399 7.67188 13.1499 7.67188 11.9999C7.67188 9.60992 9.61187 7.66992 12.0019 7.66992C13.1519 7.66992 14.2419 8.11992 15.0619 8.93992C15.2019 9.07992 15.2819 9.26992 15.2819 9.46992C15.2819 9.66992 15.2019 9.85992 15.0619 9.99992L10.0019 15.0599C9.85187 15.2099 9.66188 15.2799 9.47188 15.2799ZM12.0019 9.16992C10.4419 9.16992 9.17188 10.4399 9.17188 11.9999C9.17188 12.4999 9.30187 12.9799 9.54187 13.3999L13.4019 9.53992C12.9819 9.29992 12.5019 9.16992 12.0019 9.16992Z"
            fill={color}
          />
          <path
            d="M5.60375 18.51C5.43375 18.51 5.25375 18.45 5.11375 18.33C4.04375 17.42 3.08375 16.3 2.26375 15C1.20375 13.35 1.20375 10.66 2.26375 8.99998C4.70375 5.17998 8.25375 2.97998 12.0037 2.97998C14.2037 2.97998 16.3738 3.73998 18.2738 5.16998C18.6038 5.41998 18.6737 5.88998 18.4237 6.21998C18.1737 6.54998 17.7038 6.61998 17.3738 6.36998C15.7338 5.12998 13.8737 4.47998 12.0037 4.47998C8.77375 4.47998 5.68375 6.41998 3.52375 9.80998C2.77375 10.98 2.77375 13.02 3.52375 14.19C4.27375 15.36 5.13375 16.37 6.08375 17.19C6.39375 17.46 6.43375 17.93 6.16375 18.25C6.02375 18.42 5.81375 18.51 5.60375 18.51Z"
            fill={color}
          />
          <path
            d="M12.0025 21.02C10.6725 21.02 9.3725 20.75 8.1225 20.22C7.7425 20.06 7.5625 19.62 7.7225 19.24C7.8825 18.86 8.3225 18.68 8.7025 18.84C9.7625 19.29 10.8725 19.52 11.9925 19.52C15.2225 19.52 18.3125 17.58 20.4725 14.19C21.2225 13.02 21.2225 10.98 20.4725 9.81C20.1625 9.32 19.8225 8.85 19.4625 8.41C19.2025 8.09 19.2525 7.62 19.5725 7.35C19.8925 7.09 20.3625 7.13 20.6325 7.46C21.0225 7.94 21.4025 8.46 21.7425 9C22.8025 10.65 22.8025 13.34 21.7425 15C19.3025 18.82 15.7525 21.02 12.0025 21.02Z"
            fill={color}
          />
          <path
            d="M12.6915 16.2701C12.3415 16.2701 12.0215 16.0201 11.9515 15.6601C11.8715 15.2501 12.1415 14.8601 12.5515 14.7901C13.6515 14.5901 14.5715 13.6701 14.7715 12.5701C14.8515 12.1601 15.2415 11.9001 15.6515 11.9701C16.0615 12.0501 16.3315 12.4401 16.2515 12.8501C15.9315 14.5801 14.5515 15.9501 12.8315 16.2701C12.7815 16.2601 12.7415 16.2701 12.6915 16.2701Z"
            fill={color}
          />
          <path
            d="M1.9975 22.75C1.8075 22.75 1.6175 22.68 1.4675 22.53C1.1775 22.24 1.1775 21.76 1.4675 21.47L8.9375 14C9.2275 13.71 9.7075 13.71 9.9975 14C10.2875 14.29 10.2875 14.77 9.9975 15.06L2.5275 22.53C2.3775 22.68 2.1875 22.75 1.9975 22.75Z"
            fill={color}
          />
          <path
            d="M14.5287 10.2199C14.3387 10.2199 14.1488 10.1499 13.9988 9.99994C13.7088 9.70994 13.7088 9.22994 13.9988 8.93994L21.4687 1.46994C21.7587 1.17994 22.2388 1.17994 22.5288 1.46994C22.8188 1.75994 22.8188 2.23994 22.5288 2.52994L15.0588 9.99994C14.9088 10.1499 14.7187 10.2199 14.5287 10.2199Z"
            fill={color}
          />
        </svg>
      );
    case "eye":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.0019 16.3299C9.61187 16.3299 7.67188 14.3899 7.67188 11.9999C7.67188 9.60992 9.61187 7.66992 12.0019 7.66992C14.3919 7.66992 16.3319 9.60992 16.3319 11.9999C16.3319 14.3899 14.3919 16.3299 12.0019 16.3299ZM12.0019 9.16992C10.4419 9.16992 9.17188 10.4399 9.17188 11.9999C9.17188 13.5599 10.4419 14.8299 12.0019 14.8299C13.5619 14.8299 14.8319 13.5599 14.8319 11.9999C14.8319 10.4399 13.5619 9.16992 12.0019 9.16992Z"
            fill={color}
          />
          <path
            d="M11.9981 21.02C8.23812 21.02 4.68813 18.82 2.24812 15C1.18813 13.35 1.18813 10.66 2.24812 8.99998C4.69812 5.17998 8.24813 2.97998 11.9981 2.97998C15.7481 2.97998 19.2981 5.17998 21.7381 8.99998C22.7981 10.65 22.7981 13.34 21.7381 15C19.2981 18.82 15.7481 21.02 11.9981 21.02ZM11.9981 4.47998C8.76813 4.47998 5.67813 6.41998 3.51813 9.80998C2.76813 10.98 2.76813 13.02 3.51813 14.19C5.67813 17.58 8.76813 19.52 11.9981 19.52C15.2281 19.52 18.3181 17.58 20.4781 14.19C21.2281 13.02 21.2281 10.98 20.4781 9.80998C18.3181 6.41998 15.2281 4.47998 11.9981 4.47998Z"
            fill={color}
          />
        </svg>
      );
    case "fileCheck":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 13L11 15L15 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C5.934 21 5 18.75 5 12C5 5.25 5.934 3 12 3C18.066 3 19 5.25 19 12C19 18.75 18.066 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 3.1055V8.0005H18.797"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "fileMenus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 13H14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C5.934 21 5 18.75 5 12C5 5.25 5.934 3 12 3C18.066 3 19 5.25 19 12C19 18.75 18.066 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 3.1055V8.0005H18.797"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "fileOff":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 15L14 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 11L14 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C5.934 21 5 18.75 5 12C5 5.25 5.934 3 12 3C18.066 3 19 5.25 19 12C19 18.75 18.066 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 3.1055V8.0005H18.797"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "filePlus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 13H14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 11V15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C5.934 21 5 18.75 5 12C5 5.25 5.934 3 12 3C18.066 3 19 5.25 19 12C19 18.75 18.066 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 3.1055V8.0005H18.797"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "fileText":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C5.934 21 5 18.75 5 12C5 5.25 5.934 3 12 3C18.066 3 19 5.25 19 12C19 18.75 18.066 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 3.1055V8.0005H18.797"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 12H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 15H12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "file":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C5.933 21 5 18.75 5 12C5 5.25 5.933 3 12 3C18.067 3 19 5.25 19 12C19 18.75 18.067 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 3.1055V8.0005H18.796"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "filgter":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5.01577 5.161C5.32477 6.876 6.482 10.185 10 13V17L14 20V13C17.518 10.185 18.695 6.876 19.003 5.161C19.113 4.554 18.618 4 18 4H6.00277C5.38577 4 4.90577 4.554 5.01577 5.161Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "film":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C5.066 21 4 18.75 4 12C4 5.25 5.066 3 12 3C18.934 3 20 5.25 20 12C20 18.75 18.934 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 3.4082V20.5922"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 3.4082V20.5922"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 12H4"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 8H19.766"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.00003 8H4.23303"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 16H19.766"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.00003 16H4.23303"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "flag":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 20V6"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 14C17 14 10 12 19 12L17.895 9.789C17.331 8.663 17.331 7.337 17.895 6.211L19 4C10 4 17 6 7 6"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "folderCheck":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 13L11 15L15 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C4.2 20 3 18.25 3 13C3 7.75 4.2 6 12 6C19.8 6 21 7.75 21 13C21 18.25 19.8 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 13V6.5C3 3.87 3.467 3 6.501 3C9.205 3 9.867 3.694 9.977 5.717"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "folderMenus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 13H14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C4.2 20 3 18.25 3 13C3 7.75 4.2 6 12 6C19.8 6 21 7.75 21 13C21 18.25 19.8 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 13V6.5C3 3.87 3.467 3 6.501 3C9.205 3 9.867 3.694 9.977 5.717"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "folderOff":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 15L14 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 11L14 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C4.2 20 3 18.25 3 13C3 7.75 4.2 6 12 6C19.8 6 21 7.75 21 13C21 18.25 19.8 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 13V6.5C3 3.87 3.467 3 6.501 3C9.205 3 9.867 3.694 9.977 5.717"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "folderPlus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 13H14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 11V15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C4.2 20 3 18.25 3 13C3 7.75 4.2 6 12 6C19.8 6 21 7.75 21 13C21 18.25 19.8 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 13V6.5C3 3.87 3.467 3 6.501 3C9.205 3 9.867 3.694 9.977 5.717"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "folder":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C4.2 20 3 18.25 3 13C3 7.75 4.2 6 12 6C19.8 6 21 7.75 21 13C21 18.25 19.8 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 13V6.5C3 3.87 3.467 3 6.501 3C9.205 3 9.867 3.694 9.977 5.717"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "gamepad":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 18C5.25 18 3 16.5 3 12C3 7.5 5.25 6 12 6C18.75 6 21 7.5 21 12C21 16.5 18.75 18 12 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 12H10"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 10V14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M17 10C17 10.553 16.552 11 16 11C15.448 11 15 10.553 15 10C15 9.447 15.448 9 16 9C16.552 9 17 9.447 17 10Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15 12C15 12.553 14.552 13 14 13C13.448 13 13 12.553 13 12C13 11.447 13.448 11 14 11C14.552 11 15 11.447 15 12Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M17 14C17 14.553 16.552 15 16 15C15.448 15 15 14.553 15 14C15 13.447 15.448 13 16 13C16.552 13 17 13.447 17 14Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19 12C19 12.553 18.552 13 18 13C17.448 13 17 12.553 17 12C17 11.447 17.448 11 18 11C18.552 11 19 11.447 19 12Z"
            fill="#333333"
          />
        </svg>
      );
    case "gift":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 13C4 13 4 12.167 4 10.5C4 8.833 4 8 12 8C20 8 20 8.833 20 10.5C20 12.167 20 13 12 13Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 13C18 19.125 18 20 12 20C6 20 6 19.125 6 13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 8V20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 6C12 7.104 11.104 8 10 8C8.896 8 8 7.104 8 6C8 4.896 8.896 4 10 4C11.104 4 12 4.896 12 6Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 6C16 7.104 15.104 8 14 8C12.896 8 12 7.104 12 6C12 4.896 12.896 4 14 4C15.104 4 16 4.896 16 6Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "globe":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 20.9999H10.875C6.525 20.9999 3 17.4749 3 13.1249V10.8749C3 6.5249 6.525 2.9999 10.875 2.9999H13.125C17.475 2.9999 21 6.5249 21 10.8749V13.1249C21 17.4749 17.475 20.9999 13.125 20.9999Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.3516 21.0019C9.75963 19.5979 7.99963 16.8539 7.99963 13.6989V10.3009C7.99963 7.1489 9.75663 4.4069 12.3436 3.0019"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 21.0019C13.592 19.5979 15.352 16.8539 15.352 13.6989V10.3009C15.352 7.1489 13.595 4.4069 11.007 3.0019"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 11.9999H3"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "grid":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M17 10C14.4 10 14 9.25 14 7C14 4.75 14.4 4 17 4C19.6 4 20 4.75 20 7C20 9.25 19.6 10 17 10Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M17 20C14.4 20 14 19.25 14 17C14 14.75 14.4 14 17 14C19.6 14 20 14.75 20 17C20 19.25 19.6 20 17 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7 10C4.4 10 4 9.25 4 7C4 4.75 4.4 4 7 4C9.6 4 10 4.75 10 7C10 9.25 9.6 10 7 10Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7 20C4.4 20 4 19.25 4 17C4 14.75 4.4 14 7 14C9.6 14 10 14.75 10 17C10 19.25 9.6 20 7 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "hardDrive":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C4 20 4 19 4 17C4 15 4 14 12 14C20 14 20 15 20 17C20 19 20 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 17C4 5.083 6 4 12 4C18 4 20 5.083 20 17"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9 17C9 17.553 8.553 18 8 18C7.447 18 7 17.553 7 17C7 16.447 7.447 16 8 16C8.553 16 9 16.447 9 17Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 17C12 17.553 11.553 18 11 18C10.447 18 10 17.553 10 17C10 16.447 10.447 16 11 16C11.553 16 12 16.447 12 17Z"
            fill="#333333"
          />
        </svg>
      );
    case "heart":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 4C14 4 12 6 12 6C12 6 10 4 8 4C6 4 4 5 4 9C4 15 11.315 19.444 12 19C12.685 19.444 20 15 20 9C20 5 18 4 16 4Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "helpCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.526 21 3 17.475 3 13.125V10.875C3 6.525 6.526 3 10.875 3H13.125C17.474 3 21 6.525 21 10.875V13.125C21 17.475 17.474 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 16C13 16.553 12.552 17 12 17C11.448 17 11 16.553 11 16C11 15.447 11.448 15 12 15C12.552 15 13 15.447 13 16Z"
            fill="#333333"
          />
          <path
            d="M10 10C10 8.896 10.896 8 12 8C13.104 8 14 8.896 14 10C14 11.104 13.104 12 12 12V13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "hexagons":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 8L11 4H6L4 8L6 12H11L13 8Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M20 12L18 8H13L11 12L13 16H18L20 12Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 16L11 12H6L4 16L6 20H11L13 16Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "home":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C5 20 4 19 4 15C4 11 9 8 12 8C15 8 20 11 20 15C20 19 19 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 9C6 5 10.062 4 12 4C13.875 4 18 5 21 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 19.8086V13.9996H12V19.9996"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9 14C9 14.553 8.552 15 8 15C7.448 15 7 14.553 7 14C7 13.447 7.448 13 8 13C8.552 13 9 13.447 9 14Z"
            stroke={color}
            fill="#333333"
          />
        </svg>
      );
    case "image":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C5.067 20 4 18 4 12C4 6 5.067 4 12 4C18.933 4 20 6 20 12C20 18 18.933 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 15C9.622 11.479 10.5 10.904 11 11C11.946 11.181 11.928 13.841 13 14C14.032 14.153 14.865 11.808 16 12C16.485 12.082 16.807 12.592 17 13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 9C16 9.553 15.552 10 15 10C14.448 10 14 9.553 14 9C14 8.447 14.448 8 15 8C15.552 8 16 8.447 16 9Z"
            fill="#333333"
          />
        </svg>
      );
    case "inbox":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.00976 14.0303C9.06976 15.3403 10.3798 16.0003 11.9998 16.0003C13.6198 16.0003 14.9298 15.3403 14.9898 14.0303C19.9998 14.0003 19.9998 15.1793 19.9998 17.0003C19.9998 19.0003 19.9998 20.0003 11.9998 20.0003C3.99976 20.0003 3.99976 19.0003 3.99976 17.0003C3.99976 15.1793 3.99976 14.0003 9.00976 14.0303Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 17C4 5.083 6 4 12 4C18 4 20 5.083 20 17"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "indentDecrease":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 7H21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 12H21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 17H21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 12H11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 9L3 12L6 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "indentIncrease":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 7H21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 12H21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 17H21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 12H3"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 15L11 12L8 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "infoCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.526 21 3 17.475 3 13.125V10.875C3 6.525 6.526 3 10.875 3H13.125C17.474 3 21 6.525 21 10.875V13.125C21 17.475 17.474 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 12V16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 8C13 8.553 12.552 9 12 9C11.448 9 11 8.553 11 8C11 7.447 11.448 7 12 7C12.552 7 13 7.447 13 8Z"
            fill={color}
          />
        </svg>
      );
    case "key":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8 20C5 20 4 19 4 16C4 13 5 12 8 12C11 12 12 13 12 16C12 19 11 20 8 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 5L11.125 12.875"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 6.5L20 9L17 12L14.5 9.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "layers":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 8L12 4L20 8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 8L12 12L20 8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 12L12 16L20 12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 16L12 20L20 16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "layout":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C6 20 4 18 4 12C4 6 6 4 12 4C18 4 20 6 20 12C20 18 18 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.23187 9H19.7679"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 9V19.769"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "lifeBuoy":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.526 21 3 17.475 3 13.125V10.875C3 6.525 6.526 3 10.875 3H13.125C17.474 3 21 6.525 21 10.875V13.125C21 17.475 17.474 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.625 17H11.375C8.959 17 7 15.041 7 12.625V11.375C7 8.959 8.959 7 11.375 7H12.625C15.041 7 17 8.959 17 11.375V12.625C17 15.041 15.041 17 12.625 17Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.6898 5.3096L15.7198 8.2806"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.27981 15.7197L5.30981 18.6907"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.27981 8.2803L5.30981 5.3093"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.6898 18.6904L15.7198 15.7194"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "like":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M14.5 19C9.733 19 9 17.75 9 14C9 10.25 9.733 9 14.5 9C19.267 9 20 10.25 20 14C20 17.75 19.267 19 14.5 19Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7 18C5.267 18 5 17.25 5 15C5 12.75 5.267 12 7 12C8.733 12 9 12.75 9 15C9 17.25 8.733 18 7 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 10C10 10 12 5 13 5C13.89 5 13.99 6.57 13.99 9.01"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "link":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 8C19 8 20 9 20 12C20 15 19 16 14 16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 16C5 16 4 15 4 12C4 9 5 8 10 8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 12H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "list":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 7H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 12H20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 17H18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7 7C7 7.552 6.553 8 6 8C5.447 8 5 7.552 5 7C5 6.448 5.447 6 6 6C6.553 6 7 6.448 7 7Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7 17C7 17.552 6.553 18 6 18C5.447 18 5 17.552 5 17C5 16.448 5.447 16 6 16C6.553 16 7 16.448 7 17Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7 12C7 12.552 6.553 13 6 13C5.447 13 5 12.552 5 12C5 11.448 5.447 11 6 11C6.553 11 7 11.448 7 12Z"
            fill="#333333"
          />
        </svg>
      );
    case "locationCheck":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 11L11 12L14 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C12 20 6 16 6 10.429C6 9 6 4 12 4C18 4 18 8.857 18 10.429C18 16 12 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "locationMenus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 10H14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C12 20 6 16 6 10.429C6 9 6 4 12 4C18 4 18 8.857 18 10.429C18 16 12 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "locationOff":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 12L14 8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 8L14 12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C12 20 6 16 6 10.429C6 9 6 4 12 4C18 4 18 8.857 18 10.429C18 16 12 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "locationPlus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 10H14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 8V12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C12 20 6 16 6 10.429C6 9 6 4 12 4C18 4 18 8.857 18 10.429C18 16 12 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "locationUser":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            stroke={color}
            clipRule="evenodd"
            d="M12 11C10.667 11 10 10.333 10 9C10 7.667 10.667 7 12 7C13.333 7 14 7.667 14 9C14 10.333 13.333 11 12 11Z"
            fill="#333333"
          />
          <path
            d="M9 14C9 14 9.75 13 12 13C14.25 13 15 14 15 14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.3604 17.9404C5.75943 17.6204 5.00043 15.7404 5.00043 11.0004C5.00043 5.7504 5.92943 4.0004 12.0004 4.0004C18.0704 4.0004 19.0004 5.7504 19.0004 11.0004C19.0004 15.7404 18.2404 17.6204 13.6394 17.9404"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.3496 17.9404H10.3606L11.9996 20.0004L13.6396 17.9404H13.6506"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "location":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8.00188 9.44655C6.58187 9.44655 5.42188 8.29321 5.42188 6.86655C5.42188 5.43988 6.58187 4.29321 8.00188 4.29321C9.42188 4.29321 10.5819 5.44655 10.5819 6.87321C10.5819 8.29988 9.42188 9.44655 8.00188 9.44655ZM8.00188 5.29321C7.13521 5.29321 6.42188 5.99988 6.42188 6.87321C6.42188 7.74655 7.12854 8.45321 8.00188 8.45321C8.87521 8.45321 9.58187 7.74655 9.58187 6.87321C9.58187 5.99988 8.86854 5.29321 8.00188 5.29321Z"
            fill={color}
          />
          <path
            d="M8.00109 15.1733C7.01443 15.1733 6.02109 14.7999 5.24776 14.0599C3.28109 12.1666 1.10776 9.14659 1.92776 5.55325C2.66776 2.29325 5.51443 0.833252 8.00109 0.833252C8.00109 0.833252 8.00109 0.833252 8.00776 0.833252C10.4944 0.833252 13.3411 2.29325 14.0811 5.55992C14.8944 9.15325 12.7211 12.1666 10.7544 14.0599C9.98109 14.7999 8.98776 15.1733 8.00109 15.1733ZM8.00109 1.83325C6.06109 1.83325 3.56776 2.86659 2.90776 5.77325C2.18776 8.91325 4.16109 11.6199 5.94776 13.3333C7.10109 14.4466 8.90776 14.4466 10.0611 13.3333C11.8411 11.6199 13.8144 8.91325 13.1078 5.77325C12.4411 2.86659 9.94109 1.83325 8.00109 1.83325Z"
            fill={color}
          />
        </svg>
      );
    case "lock":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C6 20 5 19 5 15C5 11 6 10 12 10C18 10 19 11 19 15C19 19 18 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.01951 10.29C8.00951 9.945 7.99951 9.574 7.99951 9.177C7.99951 5 8.99951 4 11.9995 4C14.9995 4 15.9995 5 15.9995 9.177C15.9995 9.574 15.9905 9.945 15.9805 10.29"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 14V16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "login":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M13 11.9999H5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 14.9999L13 11.9999L10 8.99989"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.8887 3.99989C18.0897 3.99989 18.9997 4.99989 18.9997 11.9999C18.9997 18.9999 18.0897 19.9999 13.8887 19.9999"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "mapX":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M4 6L9 4L15 6L20 4V18L15 20L9 18L4 20V6Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 13L17 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 9L17 13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 11C12 11.553 11.553 12 11 12C10.447 12 10 11.553 10 11C10 10.447 10.447 10 11 10C11.553 10 12 10.447 12 11Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9 12C9 12.553 8.553 13 8 13C7.447 13 7 12.553 7 12C7 11.447 7.447 11 8 11C8.553 11 9 11.447 9 12Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8 15C8 15.553 7.553 16 7 16C6.447 16 6 15.553 6 15C6 14.447 6.447 14 7 14C7.553 14 8 14.447 8 15Z"
            fill="#333333"
          />
        </svg>
      );
    case "map":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M4 6L9 4L15 6L20 4V18L15 20L9 18L4 20V6Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 4V18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 6V20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "maximize":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19 5L14 10"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 9V5H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 19L10 14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 15V19H9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "maximize2":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 4C19.6 4 20 4.75 20 7"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 17C20 19.25 19.6 20 17 20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 7C4 4.75 4.4 4 7 4"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 20C4.4 20 4 19.25 4 17"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "menuCircles":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5 7C3.896 7 3 6.104 3 5C3 3.896 3.896 3 5 3C6.104 3 7 3.896 7 5C7 6.104 6.104 7 5 7Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5 14C3.896 14 3 13.104 3 12C3 10.896 3.896 10 5 10C6.104 10 7 10.896 7 12C7 13.104 6.104 14 5 14Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5 21C3.896 21 3 20.104 3 19C3 17.896 3.896 17 5 17C6.104 17 7 17.896 7 19C7 20.104 6.104 21 5 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 7C10.896 7 10 6.104 10 5C10 3.896 10.896 3 12 3C13.104 3 14 3.896 14 5C14 6.104 13.104 7 12 7Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 14C10.896 14 10 13.104 10 12C10 10.896 10.896 10 12 10C13.104 10 14 10.896 14 12C14 13.104 13.104 14 12 14Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C10.896 21 10 20.104 10 19C10 17.896 10.896 17 12 17C13.104 17 14 17.896 14 19C14 20.104 13.104 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19 7C17.896 7 17 6.104 17 5C17 3.896 17.896 3 19 3C20.104 3 21 3.896 21 5C21 6.104 20.104 7 19 7Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19 14C17.896 14 17 13.104 17 12C17 10.896 17.896 10 19 10C20.104 10 21 10.896 21 12C21 13.104 20.104 14 19 14Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19 21C17.896 21 17 20.104 17 19C17 17.896 17.896 17 19 17C20.104 17 21 17.896 21 19C21 20.104 20.104 21 19 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "menuLines":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 7H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 12H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 17H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "menus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 12H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "minimize1":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 14L5 19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 18V14H6"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 10L19 5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 6V10H18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "minimize2":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 16C7.6 16 8 16.75 8 19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 5C8 7.25 7.6 8 5 8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 19C16 16.75 16.4 16 19 16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 8C16.4 8 16 7.25 16 5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "monitor":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 17C5.25 17 3 15.25 3 10C3 4.75 5.25 3 12 3C18.75 3 21 4.75 21 10C21 15.25 18.75 17 12 17Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 20H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 17V20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "moreHor":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7 12C7 13.104 6.104 14 5 14C3.896 14 3 13.104 3 12C3 10.896 3.896 10 5 10C6.104 10 7 10.896 7 12Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M14 12C14 13.104 13.104 14 12 14C10.896 14 10 13.104 10 12C10 10.896 10.896 10 12 10C13.104 10 14 10.896 14 12Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M21 12C21 13.104 20.104 14 19 14C17.896 14 17 13.104 17 12C17 10.896 17.896 10 19 10C20.104 10 21 10.896 21 12Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "moreVer":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 7C10.896 7 10 6.104 10 5C10 3.896 10.896 3 12 3C13.104 3 14 3.896 14 5C14 6.104 13.104 7 12 7Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 14C10.896 14 10 13.104 10 12C10 10.896 10.896 10 12 10C13.104 10 14 10.896 14 12C14 13.104 13.104 14 12 14Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C10.896 21 10 20.104 10 19C10 17.896 10.896 17 12 17C13.104 17 14 17.896 14 19C14 20.104 13.104 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "navigation":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19 5.11153C20 6.11153 15 20.1115 13 20.1115C11 20.1115 11 14.1115 11 14.1115C11 14.1115 5 14.1115 5 12.1115C5 10.1115 18 4.11153 19 5.11153Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "paperClip":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 9.0229C20 9.0229 19.1116 11.0229 15.1116 15.0229C11.1116 19.0229 7.11157 20.0229 5.11157 18.0229C3.11157 16.0229 3.45457 13.6799 9.11157 8.0229C14.7686 2.3659 16.1116 4.0229 17.1116 5.0229C18.1116 6.0229 19.4016 6.7329 15.1116 11.0229C10.8216 15.3129 9.17257 16.0839 8.11157 15.0229C7.05057 13.9619 7.82157 13.3129 12.1116 9.0229"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "pen":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5 5C5 5 12 5 15.5 8.5C16.667 9.667 16.667 13.167 16.667 13.167L13.167 16.667C13.167 16.667 9.667 16.667 8.5 15.5C5 12 5 5 5 5Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.58587 12.4141C8.80487 11.6331 8.80487 10.3671 9.58587 9.5861C10.3669 8.8051 11.6329 8.8051 12.4139 9.5861C13.1949 10.3671 13.1949 11.6331 12.4139 12.4141C11.6329 13.1951 10.3669 13.1951 9.58587 12.4141Z"
            fill="#333333"
          />
          <path
            d="M13.167 16.667L15.5 19L19 15.5L16.667 13.167"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 5L10.833 10.833"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "phoneCall":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11.6359 15.1666C10.8826 15.1666 10.0893 14.9866 9.26927 14.6399C8.46927 14.2999 7.6626 13.8333 6.87594 13.2666C6.09594 12.6933 5.3426 12.0533 4.62927 11.3533C3.9226 10.6399 3.2826 9.88659 2.71594 9.11325C2.1426 8.31325 1.6826 7.51325 1.35594 6.73992C1.00927 5.91325 0.835938 5.11325 0.835938 4.35992C0.835938 3.83992 0.929271 3.34659 1.10927 2.88659C1.29594 2.41325 1.59594 1.97325 2.0026 1.59325C2.51594 1.08659 3.1026 0.833252 3.72927 0.833252C3.98927 0.833252 4.25594 0.893252 4.4826 0.999919C4.7426 1.11992 4.9626 1.29992 5.1226 1.53992L6.66927 3.71992C6.80927 3.91325 6.91594 4.09992 6.98927 4.28659C7.07594 4.48659 7.1226 4.68659 7.1226 4.87992C7.1226 5.13325 7.04927 5.37992 6.90927 5.61325C6.80927 5.79325 6.65594 5.98659 6.4626 6.17992L6.00927 6.65325C6.01594 6.67325 6.0226 6.68659 6.02927 6.69992C6.10927 6.83992 6.26927 7.07992 6.57594 7.43992C6.9026 7.81325 7.20927 8.15325 7.51594 8.46659C7.90927 8.85325 8.23594 9.15992 8.5426 9.41325C8.9226 9.73325 9.16927 9.89325 9.31594 9.96659L9.3026 9.99992L9.78927 9.51992C9.99594 9.31325 10.1959 9.15992 10.3893 9.05992C10.7559 8.83325 11.2226 8.79325 11.6893 8.98659C11.8626 9.05992 12.0493 9.15992 12.2493 9.29992L14.4626 10.8733C14.7093 11.0399 14.8893 11.2533 14.9959 11.5066C15.0959 11.7599 15.1426 11.9933 15.1426 12.2266C15.1426 12.5466 15.0693 12.8666 14.9293 13.1666C14.7893 13.4666 14.6159 13.7266 14.3959 13.9666C14.0159 14.3866 13.6026 14.6866 13.1226 14.8799C12.6626 15.0666 12.1626 15.1666 11.6359 15.1666ZM3.72927 1.83325C3.3626 1.83325 3.0226 1.99325 2.69594 2.31325C2.38927 2.59992 2.17594 2.91325 2.0426 3.25325C1.9026 3.59992 1.83594 3.96659 1.83594 4.35992C1.83594 4.97992 1.9826 5.65325 2.27594 6.34659C2.57594 7.05325 2.99594 7.78659 3.52927 8.51992C4.0626 9.25325 4.66927 9.96659 5.33594 10.6399C6.0026 11.2999 6.7226 11.9133 7.4626 12.4533C8.1826 12.9799 8.9226 13.4066 9.65594 13.7133C10.7959 14.1999 11.8626 14.3133 12.7426 13.9466C13.0826 13.8066 13.3826 13.5933 13.6559 13.2866C13.8093 13.1199 13.9293 12.9399 14.0293 12.7266C14.1093 12.5599 14.1493 12.3866 14.1493 12.2133C14.1493 12.1066 14.1293 11.9999 14.0759 11.8799C14.0559 11.8399 14.0159 11.7666 13.8893 11.6799L11.6759 10.1066C11.5426 10.0133 11.4226 9.94659 11.3093 9.89992C11.1626 9.83992 11.1026 9.77992 10.8759 9.91992C10.7426 9.98659 10.6226 10.0866 10.4893 10.2199L9.9826 10.7199C9.7226 10.9733 9.3226 11.0333 9.01594 10.9199L8.83594 10.8399C8.5626 10.6933 8.2426 10.4666 7.88927 10.1666C7.56927 9.89325 7.2226 9.57325 6.8026 9.15992C6.47594 8.82659 6.14927 8.47325 5.80927 8.07992C5.49594 7.71325 5.26927 7.39992 5.12927 7.13992L5.04927 6.93992C5.00927 6.78659 4.99594 6.69992 4.99594 6.60659C4.99594 6.36659 5.0826 6.15325 5.24927 5.98659L5.74927 5.46659C5.8826 5.33325 5.9826 5.20659 6.04927 5.09325C6.1026 5.00659 6.1226 4.93325 6.1226 4.86659C6.1226 4.81325 6.1026 4.73325 6.06927 4.65325C6.0226 4.54659 5.94927 4.42659 5.85594 4.29992L4.30927 2.11325C4.2426 2.01992 4.1626 1.95325 4.0626 1.90659C3.95594 1.85992 3.8426 1.83325 3.72927 1.83325ZM9.3026 10.0066L9.19594 10.4599L9.37594 9.99325C9.3426 9.98659 9.31594 9.99325 9.3026 10.0066Z"
            fill={color}
          />
          <path
            d="M12.3333 6.50008C12.06 6.50008 11.8333 6.27341 11.8333 6.00008C11.8333 5.76008 11.5933 5.26008 11.1933 4.83341C10.8 4.41341 10.3667 4.16675 10 4.16675C9.72667 4.16675 9.5 3.94008 9.5 3.66675C9.5 3.39341 9.72667 3.16675 10 3.16675C10.6467 3.16675 11.3267 3.51341 11.92 4.14675C12.4733 4.74008 12.8333 5.46675 12.8333 6.00008C12.8333 6.27341 12.6067 6.50008 12.3333 6.50008Z"
            fill={color}
          />
          <path
            d="M14.6667 6.49992C14.3933 6.49992 14.1667 6.27325 14.1667 5.99992C14.1667 3.69992 12.3 1.83325 10 1.83325C9.72667 1.83325 9.5 1.60659 9.5 1.33325C9.5 1.05992 9.72667 0.833252 10 0.833252C12.8467 0.833252 15.1667 3.15325 15.1667 5.99992C15.1667 6.27325 14.94 6.49992 14.6667 6.49992Z"
            fill={color}
          />
        </svg>
      );
    case "phoneForward":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 4L9 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 4H4V8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 4C14 4 13 5.343 13 7C13 8.453 14 9 14 10C14 11 11 14 10 14C9 14 8.454 13 7 13C5.343 13 4 14 4 16C4 18 6 20 8 20C10 20 12 20 16 16C20 12 20 10 20 8C20 6 18 4 16 4Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "phoneIncoming":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 9L4 4"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 9H9V5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 4C14 4 13 5.343 13 7C13 8.453 14 9 14 10C14 11 11 14 10 14C9 14 8.454 13 7 13C5.343 13 4 14 4 16C4 18 6 20 8 20C10 20 12 20 16 16C20 12 20 10 20 8C20 6 18 4 16 4Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "phoneOff":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 4C14 4 13 5.343 13 7C13 8.453 14 9 14 10C14 11 11 14 10 14C9 14 8.454 13 7 13C5.343 13 4 14 4 16C4 18 6 20 8 20C10 20 12 20 16 16C20 12 20 10 20 8C20 6 18 4 16 4Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 8L8 4"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 4L8 8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "phone":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 4C14 4 13 5.343 13 7C13 8.453 14 9 14 10C14 11 11 14 10 14C9 14 8.454 13 7 13C5.343 13 4 14 4 16C4 18 6 20 8 20C10 20 12 20 16 16C20 12 20 10 20 8C20 6 18 4 16 4Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "photoCamera":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 4H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9 11C9 11.553 8.552 12 8 12C7.448 12 7 11.553 7 11C7 10.447 7.448 10 8 10C8.552 10 9 10.447 9 11Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C5.067 20 4 18.375 4 13.5C4 8.625 5.067 7 12 7C18.933 7 20 8.625 20 13.5C20 18.375 18.933 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 13.5C16 14.881 14.881 16 13.5 16C12.119 16 11 14.881 11 13.5C11 12.119 12.119 11 13.5 11C14.881 11 16 12.119 16 13.5Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "playCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.525 21 3 17.475 3 13.125V10.875C3 6.525 6.525 3 10.875 3H13.125C17.475 3 21 6.525 21 10.875V13.125C21 17.475 17.475 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11 9C10.54 9 10.037 10.629 10 12C9.95701 13.61 10.46 15 11 15C12 15 15 13 15 12C15 11 12 9 11 9Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "play":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.00316 7C8.23616 7 7.06516 9.715 7.00316 12C6.93116 14.684 8.10316 17 9.00316 17C10.6702 17 16.0032 13.667 16.0032 12C16.0032 10.333 10.6702 7 9.00316 7Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "pluseCircle-1":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.525 21 3 17.475 3 13.125V10.875C3 6.525 6.525 3 10.875 3H13.125C17.475 3 21 6.525 21 10.875V13.125C21 17.475 17.475 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 12H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "plusCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.525 21 3 17.475 3 13.125V10.875C3 6.525 6.525 3 10.875 3H13.125C17.475 3 21 6.525 21 10.875V13.125C21 17.475 17.475 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 12H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 9V15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "plus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 12H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 9V15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "poll":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 17V15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 17V7"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 17V11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "poo":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.01 13.54C6.031 11.57 6.45 9 12 9C14.362 9 15 6 12 4C18.1 4 18.12 11.6 18.031 13.55L18.029 13.557C20 14.18 20 15.328 20 17C20 19.667 20 21 12 21C4 21 4 19.667 4 17C4 14.333 4 13 12 13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "presentationVideo":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 18C4 18 3 17 3 12C3 7 4 6 12 6C20 6 21 7 21 12C21 17 20 18 12 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 21L16.12 17.85"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.87988 17.8496L6.99988 20.9996"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.1699 6.00979L11.9999 2.99979L12.8299 6.00979"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11 9C10.54 9 10.037 10.629 10 12C9.95701 13.61 10.46 15 11 15C12 15 15 13 15 12C15 11 12 9 11 9Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "print":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17.9902 17.5303C20.4902 16.9293 21.0002 15.6903 21.0002 13.5003C21.0002 11.2903 20.4902 10.0403 17.9402 9.4503C16.5992 9.1303 14.7002 9.00031 12.0002 9.00031C9.30024 9.00031 7.40024 9.1303 6.05924 9.4503C3.51024 10.0403 3.00024 11.2903 3.00024 13.5003C3.00024 15.6903 3.51024 16.9293 6.01024 17.5303"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C6.8 21 6 20 6 17C6 14 6.8 13 12 13C17.2 13 18 14 18 17C18 20 17.2 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 9C6 4.5 6.8 3 12 3C17.2 3 18 4.5 18 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "refresh":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M22 12C22 17.52 17.52 22 12 22C6.48 22 3.11 16.44 3.11 16.44M3.11 16.44H7.63M3.11 16.44V21.44M2 12C2 6.48 6.44 2 12 2C18.67 2 22 7.56 22 7.56M22 7.56V2.56M22 7.56H17.56"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "repeat":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 12C4 9 6 7 11 7H18.125"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 12C20 15 17.875 17 13 17H5.875"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 9L20 7L18 5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 15L4 17L6 19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "rotate":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19 10C19 6 16 4 12.125 4H9.875C6 4 3 6 3 10V14C3 18 6 20 9.875 20H12.125C16 20 19 18 19 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 10L19 12L21 10"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "save":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 4.5C8 7.125 8.533 8 12 8H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 19C7 14.5 7.667 13 12 13C16.333 13 17 14.5 17 19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C5.066 20 4 18 4 12C4 6 5.066 4 12 4H14C16 4 20 8 20 10V12C20 18 18.934 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "search":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.875 18H11.125C8 18 5 15 5 11.875V10.125C5 7 8 4 11.125 4H12.875C16 4 19 7 19 10.125V11.875C19 15 16 18 12.875 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 20L16.89 16.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "send":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19 4.1115C20 5.1115 15 19.1115 13 19.1115C11 19.1115 11 13.1115 11 13.1115C11 13.1115 5 13.1115 5 11.1115C5 9.1115 18 3.1115 19 4.1115Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 13.1115L19 4.11151"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "server":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C4 20 4 19 4 17C4 15 4 14 12 14C20 14 20 15 20 17C20 19 20 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9 17C9 17.553 8.552 18 8 18C7.448 18 7 17.553 7 17C7 16.447 7.448 16 8 16C8.552 16 9 16.447 9 17Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 11C4 11 4 10 4 8C4 6 4 5 12 5C20 5 20 6 20 8C20 10 20 11 12 11Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9 8C9 8.553 8.552 9 8 9C7.448 9 7 8.553 7 8C7 7.447 7.448 7 8 7C8.552 7 9 7.447 9 8Z"
            fill="#333333"
          />
        </svg>
      );
    case "setting1":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.2314 6.03521C10.2314 4.00021 10.3734 4.00021 12.0004 4.00021C13.6274 4.00021 13.7684 4.00021 13.7684 6.03521"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.2314 17.9648C10.2314 19.9998 10.3734 19.9998 12.0004 19.9998C13.6274 19.9998 13.7684 19.9998 13.7684 17.9648"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.9648 10.2314C19.9998 10.2314 19.9998 10.3734 19.9998 12.0004C19.9998 13.6274 19.9998 13.7684 17.9648 13.7684"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.03524 13.7686C4.00024 13.7686 4.00024 13.6266 4.00024 11.9996C4.00024 10.3726 4.00024 10.2316 6.03524 10.2316"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.9688 6.52441C16.4088 5.09341 16.5067 5.19141 17.6537 6.34641C18.8087 7.49341 18.9067 7.59041 17.4757 9.03141"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.52444 14.9688C5.09344 16.4088 5.19144 16.5068 6.34644 17.6538C7.49344 18.8088 7.59044 18.9068 9.03144 17.4758"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.4756 14.9688C18.9066 16.4088 18.8086 16.5068 17.6536 17.6538C16.5066 18.8088 16.4096 18.9068 14.9686 17.4758"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.52444 9.03131C5.09344 7.59131 5.19144 7.49331 6.34644 6.34631C7.49344 5.19131 7.59044 5.09331 9.03144 6.52431"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.5244 9.03131C6.3204 9.41331 6.1514 9.81331 6.0354 10.2313"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.5244 14.9688C6.3204 14.5868 6.1514 14.1868 6.0354 13.7688"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.9687 17.4756C14.5867 17.6796 14.1867 17.8486 13.7687 17.9646"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.9648 10.2314C17.8488 9.8134 17.6798 9.4134 17.4758 9.0314"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.9687 6.5244C14.5867 6.3204 14.1867 6.1514 13.7687 6.0354"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.9648 13.7686C17.8488 14.1866 17.6798 14.5866 17.4758 14.9686"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.2314 17.9648C9.81337 17.8488 9.41337 17.6798 9.03137 17.4758"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.2314 6.03519C9.81337 6.15119 9.41337 6.32019 9.03137 6.52419"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15 12C15 13.657 13.657 15 12 15C10.343 15 9 13.657 9 12C9 10.343 10.343 9 12 9C13.657 9 15 10.343 15 12Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "setting2":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 4V20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 12H20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 4V20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 16H14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 4V20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 8H8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "share":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M17 10C14.4 10 14 9.25 14 7C14 4.75 14.4 4 17 4C19.6 4 20 4.75 20 7C20 9.25 19.6 10 17 10Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M17 20C14.4 20 14 19.25 14 17C14 14.75 14.4 14 17 14C19.6 14 20 14.75 20 17C20 19.25 19.6 20 17 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7 15C4.4 15 4 14.25 4 12C4 9.75 4.4 9 7 9C9.6 9 10 9.75 10 12C10 14.25 9.6 15 7 15Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.1104 8.4502L9.8894 10.5502"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.1104 15.5498L9.8894 13.4498"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shieldCheck":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C12 20 5 19 5 6L12 4L19 6C19 19 12 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 11L11 13L15 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shieldOff":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 20C12.805 20.864 12 21 12 21C12 21 6.414 20.266 5 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 13C18.453 11.139 19 8.816 19 6C16 6 14 6 12 3L10 5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 4L20 20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shieldX":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 13L14 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 9L14 13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C12 20 5 19 5 6L12 4L19 6C19 19 12 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shield":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C12 20 5 19 5 6L12 4L19 6C19 19 12 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shoppingBag":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C5.933 21 5 19.25 5 14C5 8.75 5.933 7 12 7C18.067 7 19 8.75 19 14C19 19.25 18.067 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C5.933 21 5 18.75 5 12C5 5.25 5.933 3 12 3C18.067 3 19 5.25 19 12C19 18.75 18.067 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 11C15 13.25 14.6 14 12 14C9.4 14 9 13.25 9 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shoppingCard":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.5 16C7.867 16 7 14.75 7 11C7 9 7.867 8 13.5 8C19.133 8 20 9 20 11C20 14.75 19.133 16 13.5 16Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 19.5C12 20.328 11.329 21 10.5 21C9.671 21 9 20.328 9 19.5C9 18.672 9.671 18 10.5 18C11.329 18 12 18.672 12 19.5Z"
            fill={color}
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M18 19.5C18 20.328 17.329 21 16.5 21C15.671 21 15 20.328 15 19.5C15 18.672 15.671 18 16.5 18C17.329 18 18 18.672 18 19.5Z"
            fill={color}
          />
          <path
            d="M3 4H5L7 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shuffle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 4L4 20"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 8V4H16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 9L4 4"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 20L15 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 20H20V16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "sideMenu":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C6 20 4 18 4 12C4 6 6 4 12 4C18 4 20 6 20 12C20 18 18 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 19.7695V4.2305"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "slide":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 18C7 18 6 17 6 12C6 7 7 6 12 6C17 6 18 7 18 12C18 17 17 18 12 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 9V15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 9V15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "smartphoneCheck":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 10L11 12L15 8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C5.933 21 5 18.75 5 12C5 5.25 5.933 3 12 3C18.067 3 19 5.25 19 12C19 18.75 18.067 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 17C13 17.553 12.552 18 12 18C11.448 18 11 17.553 11 17C11 16.447 11.448 16 12 16C12.552 16 13 16.447 13 17Z"
            fill="#333333"
          />
        </svg>
      );
    case "smartphoneX":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 12L14 8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 8L14 12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C5.933 21 5 18.75 5 12C5 5.25 5.933 3 12 3C18.067 3 19 5.25 19 12C19 18.75 18.067 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 17C13 17.553 12.552 18 12 18C11.448 18 11 17.553 11 17C11 16.447 11.448 16 12 16C12.552 16 13 16.447 13 17Z"
            fill="#333333"
          />
        </svg>
      );
    case "smartphone":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C5.933 21 5 18.75 5 12C5 5.25 5.933 3 12 3C18.067 3 19 5.25 19 12C19 18.75 18.067 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 17C13 17.553 12.552 18 12 18C11.448 18 11 17.553 11 17C11 16.447 11.448 16 12 16C12.552 16 13 16.447 13 17Z"
            fill="#333333"
          />
        </svg>
      );
    case "sortDown":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 7H13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 12H17"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 17H21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 16V8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 13L6 16L9 13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "sortUp":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 17H13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 12H17"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 7H21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 8V16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 11L6 8L9 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "speaker":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21C5.933 21 5 18.75 5 12C5 5.25 5.933 3 12 3C18.067 3 19 5.25 19 12C19 18.75 18.067 21 12 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13 7C13 7.553 12.552 8 12 8C11.448 8 11 7.553 11 7C11 6.447 11.448 6 12 6C12.552 6 13 6.447 13 7Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15 14C15 15.657 13.657 17 12 17C10.343 17 9 15.657 9 14C9 12.343 10.343 11 12 11C13.657 11 15 12.343 15 14Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "spyglass":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 14.2357C13.32 14.6257 14.94 13.2957 17.06 11.1757C19.84 8.3957 19.73 7.9657 18 6.2357C16.27 4.5057 15.84 4.3957 13.06 7.1757C10.94 9.2957 9.61 10.9157 10 12.2357"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 14.2357C11.79 14.4657 11.75 14.4857 11.48 14.7557C9.44002 16.7967 8.87002 17.1057 8.00002 16.2357C7.13002 15.3657 7.44002 14.7967 9.48002 12.7557C9.75002 12.4857 9.77002 12.4457 10 12.2357C10.11 12.6457 11.59 14.1257 12 14.2357Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 16.2357L6 18.2357"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 18.2357L6 19.2357"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "star":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.0457 4.66825L14.7477 8.44025C14.9027 8.78425 15.2367 9.01125 15.6137 9.02825L19.0187 9.18525C19.9477 9.32725 20.3277 10.4672 19.6707 11.1442L17.0007 14.0002L17.3277 18.6493C17.4827 19.6063 16.4737 20.3213 15.6287 19.8533L12.4857 18.1063C12.1837 17.9383 11.8167 17.9383 11.5147 18.1063L8.37171 19.8533C7.52671 20.3213 6.51771 19.6063 6.67271 18.6493L6.96971 14.4353C6.98871 14.1573 6.89271 13.8853 6.70271 13.6823L4.32971 11.1442C3.67271 10.4672 4.05271 9.32725 4.98271 9.18525L8.38671 9.02825C8.76371 9.01125 9.09771 8.78425 9.25271 8.44025L10.9547 4.66825C11.3707 3.77725 12.6297 3.77725 13.0457 4.66825Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "swapHor":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 10H12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 13L20 10L17 7"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 14H12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 11L4 14L7 17"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tag":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C11 20 4 13 4 12V5C4 4.447 4.448 4 5 4H12C13 4 20 11 20 12C20 13 13 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9 8C9 8.553 8.552 9 8 9C7.448 9 7 8.553 7 8C7 7.447 7.448 7 8 7C8.552 7 9 7.447 9 8Z"
            fill="#333333"
          />
        </svg>
      );
    case "telephone":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 7C18.75 7 21 8.75 21 14C21 19.25 18.75 21 12 21C5.25 21 3 19.25 3 14C3 8.75 5.25 7 12 7Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 4L5 4"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 7L12 4"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 12C9.75 12 9 12.5 9 14C9 15.5 9.75 16 12 16C14.25 16 15 15.5 15 14C15 12.5 14.25 12 12 12Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "time":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 13L15 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 9L12 13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.125 21H10.875C6.525 21 3 17.475 3 13.125V10.875C3 6.525 6.525 3 10.875 3H13.125C17.475 3 21 6.525 21 10.875V13.125C21 17.475 17.475 21 13.125 21Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "telegram":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 12.6084C24 19.2358 18.6274 24.6084 12 24.6084C5.37258 24.6084 0 19.2358 0 12.6084C0 5.98101 5.37258 0.608429 12 0.608429C18.6274 0.608429 24 5.98101 24 12.6084ZM12.43 9.46736C11.2628 9.95283 8.93012 10.9576 5.43188 12.4818C4.86382 12.7077 4.56625 12.9287 4.53916 13.1447C4.49337 13.5099 4.9507 13.6537 5.57347 13.8496C5.65817 13.8762 5.74594 13.9038 5.83593 13.933C6.44862 14.1322 7.27281 14.3652 7.70128 14.3745C8.08993 14.3829 8.52372 14.2226 9.00263 13.8938C12.2711 11.6874 13.9584 10.5722 14.0643 10.5482C14.139 10.5312 14.2426 10.5099 14.3128 10.5723C14.3829 10.6346 14.376 10.7528 14.3686 10.7844C14.3233 10.9776 12.5281 12.6465 11.5991 13.5102C11.3095 13.7795 11.1041 13.9705 11.0621 14.0141C10.968 14.1118 10.8721 14.2042 10.78 14.293C10.2108 14.8418 9.7839 15.2533 10.8036 15.9252C11.2936 16.2481 11.6857 16.5152 12.0769 16.7816C12.5042 17.0725 12.9303 17.3627 13.4816 17.7241C13.6221 17.8162 13.7562 17.9118 13.8869 18.005C14.3841 18.3594 14.8307 18.6779 15.3826 18.6271C15.7032 18.5976 16.0344 18.2961 16.2027 17.3968C16.6002 15.2716 17.3816 10.6669 17.5622 8.7694C17.578 8.60316 17.5581 8.3904 17.5421 8.29701C17.5262 8.20361 17.4928 8.07054 17.3714 7.97203C17.2276 7.85537 17.0056 7.83077 16.9064 7.83243C16.455 7.84046 15.7625 8.08125 12.43 9.46736Z"
            fill="#2545C3"
          />
        </svg>
      );
    case "toggleOff":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 17C5.25 17 3 15.75 3 12C3 8.25 5.25 7 12 7C18.75 7 21 8.25 21 12C21 15.75 18.75 17 12 17Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 12C10 13.104 9.104 14 8 14C6.896 14 6 13.104 6 12C6 10.896 6.896 10 8 10C9.104 10 10 10.896 10 12Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "toggleOn":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 17C5.25 17 3 15.75 3 12C3 8.25 5.25 7 12 7C18.75 7 21 8.25 21 12C21 15.75 18.75 17 12 17Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M18 12C18 13.104 17.104 14 16 14C14.896 14 14 13.104 14 12C14 10.896 14.896 10 16 10C17.104 10 18 10.896 18 12Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "trash":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C7.5 20 6 19 6 13C6 8 7 7 12 7C17 7 18 8 18 13C18 19 16.5 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 7.21969C9.05 4.79969 9.83 3.99969 12 3.99969C14.17 3.99969 14.95 4.79969 15 7.21969"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 12V15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 12V15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "trendingDown":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 13V17H16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 7L9 12L12 9L20 17"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "trendingUp":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 11V7H16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 17L9 12L12 15L20 7"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "trend":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.4975 15.2499C7.3075 15.2499 7.1175 15.1799 6.9675 15.0299C6.6775 14.7399 6.6775 14.2599 6.9675 13.9699L10.1675 10.7699C10.3275 10.6099 10.5375 10.5299 10.7675 10.5499C10.9875 10.5699 11.1875 10.6899 11.3175 10.8799L12.4075 12.5199L15.9575 8.96994C16.2475 8.67994 16.7275 8.67994 17.0175 8.96994C17.3075 9.25994 17.3075 9.73994 17.0175 10.0299L12.8175 14.2299C12.6575 14.3899 12.4475 14.4699 12.2175 14.4499C11.9975 14.4299 11.7975 14.3099 11.6675 14.1199L10.5775 12.4799L8.0275 15.0299C7.8775 15.1799 7.6875 15.2499 7.4975 15.2499Z"
            fill={color}
          />
          <path
            d="M16.5 12.25C16.09 12.25 15.75 11.91 15.75 11.5V10.25H14.5C14.09 10.25 13.75 9.91 13.75 9.5C13.75 9.09 14.09 8.75 14.5 8.75H16.5C16.91 8.75 17.25 9.09 17.25 9.5V11.5C17.25 11.91 16.91 12.25 16.5 12.25Z"
            fill={color}
          />
          <path
            d="M15 22.75H9C3.57 22.75 1.25 20.43 1.25 15V9C1.25 3.57 3.57 1.25 9 1.25H15C20.43 1.25 22.75 3.57 22.75 9V15C22.75 20.43 20.43 22.75 15 22.75ZM9 2.75C4.39 2.75 2.75 4.39 2.75 9V15C2.75 19.61 4.39 21.25 9 21.25H15C19.61 21.25 21.25 19.61 21.25 15V9C21.25 4.39 19.61 2.75 15 2.75H9Z"
            fill={color}
          />
        </svg>
      );
    case "truck":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 15C15 15 15 9.2 14.99 9H15C20 9 20 11 20 14C20 14.615 19.514 15 18.899 15H9C4 15 4 15 4 9.62C4 6 4.917 5 9.5 5C14.083 5 14.981 6 14.99 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9 18.5C9 19.328 8.329 20 7.5 20C6.671 20 6 19.328 6 18.5C6 17.672 6.671 17 7.5 17C8.329 17 9 17.672 9 18.5Z"
            fill="#333333"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M17 18.5C17 19.328 16.329 20 15.5 20C14.671 20 14 19.328 14 18.5C14 17.672 14.671 17 15.5 17C16.329 17 17 17.672 17 18.5Z"
            fill="#333333"
          />
        </svg>
      );
    case "tv":
      return (
        <svg
          width={size}
          height="25"
          viewBox="0 0 24 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 21.4786C5.25 21.4786 3 19.7286 3 14.4786C3 9.22864 5.25 7.47864 12 7.47864C18.75 7.47864 21 9.22864 21 14.4786C21 19.7286 18.75 21.4786 12 21.4786Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 3.47864L12 7.47864L17 3.47864"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "unfoldMore":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 14L12 16L14 14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 10L12 8L10 10"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "unlock":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C6 20 5 19 5 15C5 11 6 10 12 10C18 10 19 11 19 15C19 19 18 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.01951 10.29C8.00951 9.945 7.99951 9.574 7.99951 9.177C7.99951 5 8.99951 4 11.9995 4C14.9995 4 16 4.823 16 6"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 14V16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "upload":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 5V13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 8L12 5L9 8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 14.3887C20 18.9997 19 19.9997 12 19.9997C5 19.9997 4 18.9997 4 14.3887"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "userCheck":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 11C8 11 7 10 7 8C7 6 8 5 10 5C12 5 13 6 13 8C13 10 12 11 10 11Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 19C3 16.2 4 14 10 14C16 14 17 16.2 17 19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 7L18 8L21 5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "userMenus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 11C8 11 7 10 7 8C7 6 8 5 10 5C12 5 13 6 13 8C13 10 12 11 10 11Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 19C3 16.2 4 14 10 14C16 14 17 16.2 17 19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 7H21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "userOff":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 11C8 11 7 10 7 8C7 6 8 5 10 5C12 5 13 6 13 8C13 10 12 11 10 11Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 19C3 16.2 4 14 10 14C16 14 17 16.2 17 19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 9L21 5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 5L21 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "userPlus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 11C8 11 7 10 7 8C7 6 8 5 10 5C12 5 13 6 13 8C13 10 12 11 10 11Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 19C3 16.2 4 14 10 14C16 14 17 16.2 17 19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 7H21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 5V9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "user":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 11C10 11 9 10 9 8C9 6 10 5 12 5C14 5 15 6 15 8C15 10 14 11 12 11Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 19C5 16.2 6 14 12 14C18 14 19 16.2 19 19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "users":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 11C8 11 7 10 7 8C7 6 8 5 10 5C12 5 13 6 13 8C13 10 12 11 10 11Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 19C3 16.2 4 14 10 14C16 14 17 16.2 17 19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 5C16 5 17 6 17 8C17 10 16 11 15 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 15C20.602 15.901 21 17.313 21 19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "vector":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 7H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 7H14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 12H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 17H19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "videoCameraCheck":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 12L9 13L12 10"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 18C5.5 18 4 16.5 4 12C4 7.5 5.5 6 10 6C14.5 6 16 7.5 16 12C16 16.5 14.5 18 10 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19.9976 15C20.4576 15 20.9606 13.371 20.9976 12C21.0406 10.39 20.5376 9 19.9976 9C18.9976 9 15.9976 11 15.9976 12C15.9976 13 18.9976 15 19.9976 15Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "videoCameraMenus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 12H12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 18C5.5 18 4 16.5 4 12C4 7.5 5.5 6 10 6C14.5 6 16 7.5 16 12C16 16.5 14.5 18 10 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19.9976 15C20.4576 15 20.9606 13.371 20.9976 12C21.0406 10.39 20.5376 9 19.9976 9C18.9976 9 15.9976 11 15.9976 12C15.9976 13 18.9976 15 19.9976 15Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "videoCameraPlus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 12H12"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 10V14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 18C5.5 18 4 16.5 4 12C4 7.5 5.5 6 10 6C14.5 6 16 7.5 16 12C16 16.5 14.5 18 10 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19.9976 15C20.4576 15 20.9606 13.371 20.9976 12C21.0406 10.39 20.5376 9 19.9976 9C18.9976 9 15.9976 11 15.9976 12C15.9976 13 18.9976 15 19.9976 15Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "videoCameraX":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 18C5.5 18 4 16.5 4 12C4 7.5 5.5 6 10 6C14.5 6 16 7.5 16 12C16 16.5 14.5 18 10 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19.9976 15C20.4576 15 20.9606 13.371 20.9976 12C21.0406 10.39 20.5376 9 19.9976 9C18.9976 9 15.9976 11 15.9976 12C15.9976 13 18.9976 15 19.9976 15Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 14L12 10"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 10L12 14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "videoCamera":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 18C5.5 18 4 16.5 4 12C4 7.5 5.5 6 10 6C14.5 6 16 7.5 16 12C16 16.5 14.5 18 10 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19.9976 15C20.4576 15 20.9606 13.371 20.9976 12C21.0406 10.39 20.5376 9 19.9976 9C18.9976 9 15.9976 11 15.9976 12C15.9976 13 18.9976 15 19.9976 15Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "volume1":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19 15C19 15 20 14 20 12C20 10 19 9 19 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 15C10 15 13 19 15 19C15 19 16 17 16 12C16 7 15 5 15 5C13 5 10 9 10 9C6 9 5 10 5 12C5 14 6 15 10 15Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "volume2":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 15C17 15 18 14 18 12C18 10 17 9 17 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 18C19 18 21 16 21 12C21 8 19 6 19 6"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8 15C8 15 11 19 13 19C13 19 14 17 14 12C14 7 13 5 13 5C11 5 8 9 8 9C4 9 3 10 3 12C3 14 4 15 8 15Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "volumMenus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8 15C8 15 11 19 13 19C13 19 14 17 14 12C14 7 13 5 13 5C11 5 8 9 8 9C4 9 3 10 3 12C3 14 4 15 8 15Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 12H21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "volumePlus":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8 15C8 15 11 19 13 19C13 19 14 17 14 12C14 7 13 5 13 5C11 5 8 9 8 9C4 9 3 10 3 12C3 14 4 15 8 15Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 12H21"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 10V14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "volumeX":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8 15C8 15 11 19 13 19C13 19 14 17 14 12C14 7 13 5 13 5C11 5 8 9 8 9C4 9 3 10 3 12C3 14 4 15 8 15Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 14L21 10"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 10L21 14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "volume":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 15C12 15 15 19 17 19C17 19 18 17 18 12C18 7 17 5 17 5C15 5 12 9 12 9C8 9 7 10 7 12C7 14 8 15 12 15Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "watch":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 18C8 18 6 16 6 12C6 8 7 6 12 6C17 6 18 8 18 12C18 16 16 18 12 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.2998 17.5098C8.7308 20.0398 8.9998 20.9998 11.9998 20.9998C14.9998 20.9998 15.2698 20.0398 15.6998 17.5098"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.2998 6.49018C8.7308 3.96018 8.9998 3.00018 11.9998 3.00018C14.9998 3.00018 15.2698 3.96018 15.6998 6.49018"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 9V12L14 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "zap":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M14 3L12 10L18 11L10 21L12 13L6 12L14 3Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "zoomIn":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.875 18H11.125C8 18 5 15 5 11.875V10.125C5 7 8 4 11.125 4H12.875C16 4 19 7 19 10.125V11.875C19 15 16 18 12.875 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 20L16.89 16.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 11H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 8V14"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "zoonOut":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.875 18H11.125C8 18 5 15 5 11.875V10.125C5 7 8 4 11.125 4H12.875C16 4 19 7 19 10.125V11.875C19 15 16 18 12.875 18Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 20L16.89 16.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 11H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "ruler":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19 17.75H5C2.58 17.75 1.25 16.42 1.25 14V10C1.25 7.58 2.58 6.25 5 6.25H19C21.42 6.25 22.75 7.58 22.75 10V14C22.75 16.42 21.42 17.75 19 17.75ZM5 7.75C3.42 7.75 2.75 8.42 2.75 10V14C2.75 15.58 3.42 16.25 5 16.25H19C20.58 16.25 21.25 15.58 21.25 14V10C21.25 8.42 20.58 7.75 19 7.75H5Z"
            fill={color}
          />
          <path
            d="M18 12.75C17.59 12.75 17.25 12.41 17.25 12V7C17.25 6.59 17.59 6.25 18 6.25C18.41 6.25 18.75 6.59 18.75 7V12C18.75 12.41 18.41 12.75 18 12.75Z"
            fill={color}
          />
          <path
            d="M6 11.75C5.59 11.75 5.25 11.41 5.25 11V7C5.25 6.59 5.59 6.25 6 6.25C6.41 6.25 6.75 6.59 6.75 7V11C6.75 11.41 6.41 11.75 6 11.75Z"
            fill={color}
          />
          <path
            d="M10 12.75C9.58 12.75 9.25 12.41 9.25 11.99L9.3 6.99C9.3 6.58 9.64 6.25 10.05 6.25C10.05 6.25 10.05 6.25 10.06 6.25C10.47 6.25 10.81 6.59 10.8 7.01L10.75 12.01C10.75 12.42 10.41 12.75 10 12.75Z"
            fill={color}
          />
          <path
            d="M14 10.75C13.59 10.75 13.25 10.41 13.25 10V7C13.25 6.59 13.59 6.25 14 6.25C14.41 6.25 14.75 6.59 14.75 7V10C14.75 10.41 14.41 10.75 14 10.75Z"
            fill={color}
          />
        </svg>
      );
    case "WalletMoney":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.17371 22.75C4.79371 22.75 2.84375 21.02 2.84375 18.89V16.85C2.84375 16.44 3.18375 16.1 3.59375 16.1C4.00375 16.1 4.34375 16.44 4.34375 16.85C4.34375 18.1 5.55371 19.04 7.17371 19.04C8.79371 19.04 10.0037 18.1 10.0037 16.85C10.0037 16.44 10.3437 16.1 10.7537 16.1C11.1637 16.1 11.5037 16.44 11.5037 16.85V18.89C11.5037 21.02 9.56371 22.75 7.17371 22.75ZM4.6037 19.87C5.0437 20.69 6.03371 21.25 7.17371 21.25C8.31371 21.25 9.30371 20.68 9.74371 19.87C9.03371 20.3 8.15371 20.55 7.17371 20.55C6.19371 20.55 5.3137 20.3 4.6037 19.87Z"
            fill={color}
          />
          <path
            d="M7.17371 17.7999C5.53371 17.7999 4.06374 17.0499 3.33374 15.8599C3.01374 15.3399 2.84375 14.7299 2.84375 14.1099C2.84375 13.0599 3.30374 12.0799 4.14374 11.3499C5.76374 9.92992 8.55372 9.92997 10.1837 11.34C11.0237 12.08 11.4937 13.0599 11.4937 14.1099C11.4937 14.7299 11.3237 15.3399 11.0037 15.8599C10.2837 17.0499 8.81371 17.7999 7.17371 17.7999ZM7.17371 11.7499C6.39371 11.7499 5.67373 12.0099 5.13373 12.4799C4.62373 12.9199 4.34375 13.4999 4.34375 14.1099C4.34375 14.4599 4.43371 14.78 4.61371 15.08C5.07371 15.84 6.05371 16.3099 7.17371 16.3099C8.29371 16.3099 9.27369 15.84 9.72369 15.09C9.90369 14.8 9.99371 14.4699 9.99371 14.1199C9.99371 13.5099 9.71374 12.9299 9.20374 12.4799C8.67374 12.0099 7.95371 11.7499 7.17371 11.7499Z"
            fill={color}
          />
          <path
            d="M7.17371 20.55C4.70371 20.55 2.84375 18.96 2.84375 16.86V14.11C2.84375 11.98 4.78371 10.25 7.17371 10.25C8.30371 10.25 9.38373 10.64 10.1937 11.34C11.0337 12.08 11.5037 13.06 11.5037 14.11V16.86C11.5037 18.96 9.64371 20.55 7.17371 20.55ZM7.17371 11.75C5.61371 11.75 4.34375 12.81 4.34375 14.11V16.86C4.34375 18.11 5.55371 19.05 7.17371 19.05C8.79371 19.05 10.0037 18.11 10.0037 16.86V14.11C10.0037 13.5 9.72375 12.92 9.21375 12.47C8.67375 12.01 7.95371 11.75 7.17371 11.75Z"
            fill={color}
          />
          <path
            d="M19.0399 14.7999C17.5299 14.7999 16.2499 13.6799 16.1299 12.2399C16.0499 11.4099 16.3499 10.5999 16.9499 10.0099C17.4499 9.48995 18.1599 9.19995 18.9099 9.19995H20.9999C21.9899 9.22995 22.7499 10.0099 22.7499 10.9699V13.03C22.7499 13.99 21.9899 14.7699 21.0299 14.7999H19.0399ZM20.9699 10.7H18.9199C18.5699 10.7 18.2499 10.8299 18.0199 11.0699C17.7299 11.3499 17.5899 11.7299 17.6299 12.1099C17.6799 12.7699 18.3199 13.2999 19.0399 13.2999H20.9999C21.1299 13.2999 21.2499 13.18 21.2499 13.03V10.9699C21.2499 10.8199 21.1299 10.71 20.9699 10.7Z"
            fill={color}
          />
          <path
            d="M16.0022 21.25H13.5022C13.0922 21.25 12.7522 20.91 12.7522 20.5C12.7522 20.09 13.0922 19.75 13.5022 19.75H16.0022C18.5822 19.75 20.2522 18.08 20.2522 15.5V14.8H19.0422C17.5322 14.8 16.2522 13.68 16.1322 12.24C16.0522 11.41 16.3522 10.6 16.9522 10.01C17.4522 9.49001 18.1622 9.20001 18.9122 9.20001H20.2422V8.5C20.2422 6.16 18.8722 4.54998 16.6522 4.28998C16.4122 4.24998 16.2022 4.25 15.9922 4.25H6.99219C6.75219 4.25 6.52218 4.26999 6.29218 4.29999C4.09218 4.57999 2.74219 6.18 2.74219 8.5V10.5C2.74219 10.91 2.40219 11.25 1.99219 11.25C1.58219 11.25 1.24219 10.91 1.24219 10.5V8.5C1.24219 5.42 3.14222 3.19001 6.09222 2.82001C6.36222 2.78001 6.67219 2.75 6.99219 2.75H15.9922C16.2322 2.75 16.5422 2.76 16.8622 2.81C19.8122 3.15 21.7422 5.39 21.7422 8.5V9.95001C21.7422 10.36 21.4022 10.7 20.9922 10.7H18.9122C18.5622 10.7 18.2422 10.83 18.0122 11.07C17.7222 11.35 17.5822 11.73 17.6222 12.11C17.6722 12.77 18.3122 13.3 19.0322 13.3H21.0022C21.4122 13.3 21.7522 13.64 21.7522 14.05V15.5C21.7522 18.94 19.4422 21.25 16.0022 21.25Z"
            fill={color}
          />
        </svg>
      );
    case "List":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 10C5.06667 10 4 9.25 4 7C4 4.75 5.06667 4 12 4C18.9333 4 20 4.75 20 7C20 9.25 18.9333 10 12 10Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 20C5.06667 20 4 19.25 4 17C4 14.75 5.06667 14 12 14C18.9333 14 20 14.75 20 17C20 19.25 18.9333 20 12 20Z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "triangle":
      return (
        <svg
          width="25"
          height="9"
          viewBox="0 0 25 9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15.3059 1.14255C13.4586 -0.381089 10.7903 -0.381093 8.94303 1.14254L9.48858e-05 8.51855H24.2488L15.3059 1.14255Z"
            fill="#9B5BFF"
          />
        </svg>
      );
    case "transparency":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M2 7.04348V12.6957C2 14.9623 2.23021 16.9334 3.71847 18.2101C4.44701 18.8351 5.39346 19.2196 6.54245 19.4534C7.68939 19.6868 9.10271 19.7826 10.8261 19.7826C12.3916 19.7826 13.7013 19.7036 14.7878 19.5141C15.3331 19.8637 15.9775 20.087 16.663 20.087H17.4239C18.0585 20.087 18.6578 19.8957 19.1758 19.59L21.1189 21.5332C21.5095 21.9237 22.1426 21.9237 22.5332 21.5332C22.9237 21.1426 22.9237 20.5095 22.5332 20.1189L20.59 18.1758C20.8957 17.6578 21.087 17.0585 21.087 16.4239V15.663C21.087 14.6678 20.6163 13.7592 19.9721 13.1149C19.8715 13.0144 19.7646 12.9181 19.6519 12.8272L19.6522 12.6957C19.6522 10.429 19.422 8.45791 17.9337 7.18122C17.2052 6.55625 16.2587 6.17169 15.1097 5.93788C13.9628 5.70449 12.5495 5.6087 10.8261 5.6087C10.5412 5.6087 10.2648 5.61131 9.99663 5.61674C9.88753 4.91781 9.63641 4.24361 9.03759 3.75C8.29247 3.13579 7.23453 3 6.04435 3C4.72106 3 3.54228 3.16614 2.79249 3.9919C2.41672 4.40573 2.22598 4.90264 2.12447 5.40512C2.0249 5.89804 2 6.45481 2 7.04348ZM18.7542 17.3308C18.9735 17.0357 19.087 16.7112 19.087 16.4239V15.663C19.087 15.2996 18.9054 14.8767 18.5578 14.5291C18.2103 14.1815 17.7873 14 17.4239 14H16.663C16.2996 14 15.8767 14.1815 15.5291 14.5291C15.1815 14.8767 15 15.2996 15 15.663V16.4239C15 16.7873 15.1815 17.2103 15.5291 17.5578C15.8767 17.9054 16.2996 18.087 16.663 18.087H17.4239C17.7112 18.087 18.0357 17.9735 18.3308 17.7542C18.3767 17.6664 18.4365 17.584 18.5102 17.5103C18.584 17.4365 18.6664 17.3767 18.7542 17.3308ZM13 16.4239C13 16.8698 13.0945 17.2982 13.2566 17.6933C12.5615 17.7532 11.7573 17.7826 10.8261 17.7826C9.15816 17.7826 7.89757 17.6882 6.94125 17.4936C5.98697 17.2994 5.40082 17.0182 5.02066 16.6921C4.29153 16.0666 4 14.9943 4 12.6957C4 10.397 4.29153 9.3247 5.02066 8.69921C5.40082 8.3731 5.98697 8.0919 6.94125 7.89772C7.89757 7.70312 9.15816 7.6087 10.8261 7.6087C12.494 7.6087 13.7546 7.70312 14.7109 7.89772C15.6652 8.0919 16.2514 8.3731 16.6315 8.69921C17.2836 9.25864 17.5857 10.1755 17.6422 12.0075C17.57 12.0026 17.4972 12 17.4239 12H16.663C15.6678 12 14.7592 12.4706 14.1149 13.1149C13.4706 13.7592 13 14.6678 13 15.663V16.4239ZM4.08487 5.80113C4.0289 6.07824 4.00275 6.44828 4.00021 6.95915C4.68542 6.46298 5.53628 6.14262 6.54245 5.93788C6.98237 5.84836 7.46149 5.77908 7.98226 5.72769C7.91674 5.44986 7.83114 5.34741 7.76546 5.29326C7.61101 5.16595 7.20547 5 6.04435 5C4.72937 5 4.38598 5.21212 4.27316 5.33636C4.21763 5.39753 4.14196 5.51856 4.08487 5.80113Z"
            fill={color}
          />
        </svg>
      );
    case "trade":
      return (
        <svg width={size} height={size} viewBox="0 0 30 30" fill={color}>
          <path
            d="M17.5 25L17.5 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.75 21.25L17.5 25L21.25 21.25"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 5L12.5 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16.25 8.75L12.5 5L8.75 8.75"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "deposit":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 35 35"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_1822_8353)">
            <path
              d="M17.5 18.9596V7.29297"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13.125 14.582L17.5 18.957L21.875 14.582"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8.74992 7.28906H5.83325V20.9837C5.83325 27.7081 7.29159 29.1664 17.4999 29.1664C27.7083 29.1664 29.1666 27.7081 29.1666 20.9837V7.28906H26.2499"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_1822_8353">
              <rect width="35" height="35" fill="white" />
            </clipPath>
          </defs>
        </svg>
      );
    case "withdrawal":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 35 35"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_1822_8360)">
            <path
              d="M17.5 18.9596V7.29297"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13.125 11.668L17.5 7.29297L21.875 11.668"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8.74992 7.28906H5.83325V20.9837C5.83325 27.7081 7.29159 29.1664 17.4999 29.1664C27.7083 29.1664 29.1666 27.7081 29.1666 20.9837V7.28906H26.2499"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_1822_8360">
              <rect width="35" height="35" fill="white" />
            </clipPath>
          </defs>
        </svg>
      );
    case "copy":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 18 20"
          fill="none"
        >
          <path
            stroke={color}
            fillRule="evenodd"
            clipRule="evenodd"
            d="M3.11242 5.59968C2.99056 6.37531 2.94727 7.34842 2.94727 8.57894C2.94727 9.80945 2.99056 10.7826 3.11242 11.5582C3.23432 12.3341 3.42454 12.8397 3.66705 13.1836C3.89543 13.5074 4.23722 13.7767 4.83259 13.9582C4.76028 13.2014 4.73674 12.3546 4.73674 11.421C4.73674 10.1647 4.77938 9.06546 4.92612 8.13138C5.07282 7.19763 5.33387 6.35611 5.82203 5.66383C6.77763 4.30867 8.34739 3.85532 10.4003 3.79631C9.93176 3.28437 9.061 2.94736 7.10516 2.94736C4.93072 2.94736 4.09747 3.36391 3.66705 3.9743C3.42454 4.31821 3.23432 4.82373 3.11242 5.59968ZM12.733 3.90664C12.5914 3.51524 12.4103 3.15154 12.1778 2.82173C11.1468 1.35975 9.40114 0.947357 7.10516 0.947357C4.80918 0.947357 3.06348 1.35975 2.03256 2.82173C1.5444 3.514 1.28335 4.35552 1.13665 5.28928C0.989904 6.22335 0.947266 7.32261 0.947266 8.57894C0.947266 9.83526 0.989904 10.9345 1.13665 11.8686C1.28335 12.8023 1.5444 13.6439 2.03256 14.3361C2.76736 15.3782 3.86528 15.887 5.26677 16.0933C5.40844 16.4847 5.58946 16.8484 5.82203 17.1782C6.85295 18.6402 8.59865 19.0526 10.8946 19.0526C13.1906 19.0526 14.9363 18.6402 15.9672 17.1782C16.4554 16.486 16.7164 15.6445 16.8631 14.7107C17.0099 13.7766 17.0525 12.6774 17.0525 11.421C17.0525 10.1647 17.0099 9.06546 16.8631 8.13138C16.7164 7.19763 16.4554 6.35611 15.9672 5.66383C15.2324 4.62179 14.1345 4.11297 12.733 3.90664ZM6.73674 11.421C6.73674 10.1905 6.78004 9.21742 6.90189 8.44178C7.0238 7.66583 7.21402 7.16032 7.45653 6.81641C7.88695 6.20602 8.7202 5.78946 10.8946 5.78946C13.0691 5.78946 13.9023 6.20602 14.3327 6.81641C14.5753 7.16032 14.7655 7.66583 14.8874 8.44178C15.0092 9.21742 15.0525 10.1905 15.0525 11.421C15.0525 12.6516 15.0092 13.6247 14.8874 14.4003C14.7655 15.1762 14.5753 15.6818 14.3327 16.0257C13.9023 16.6361 13.0691 17.0526 10.8946 17.0526C8.7202 17.0526 7.88695 16.6361 7.45653 16.0257C7.21402 15.6818 7.0238 15.1762 6.90189 14.4003C6.78004 13.6247 6.73674 12.6516 6.73674 11.421Z"
            fill={color}
          />
        </svg>
      );
    case "referralcode":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.82349 9.29413H18"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={color}
          />
          <path
            d="M7.29419 13.4118H8.94125"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={color}
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12.2352 13.4118C12.2352 13.8672 11.8663 14.2353 11.4117 14.2353C10.9571 14.2353 10.5881 13.8672 10.5881 13.4118C10.5881 12.9564 10.9571 12.5883 11.4117 12.5883C11.8663 12.5883 12.2352 12.9564 12.2352 13.4118Z"
            fill={color}
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11.4118 17.5294C4.98824 17.5294 4 16.0882 4 11.7647C4 7.44118 4.98824 6 11.4118 6C17.8353 6 18.8235 7.44118 18.8235 11.7647C18.8235 16.0882 17.8353 17.5294 11.4118 17.5294Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="13" y="11" width="8" height="8" rx="4" fill={color} />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15.5854 16.4142L18.4139 13.5858Z"
            fill={color}
          />
          <path
            d="M15.5854 16.4142L18.4139 13.5858"
            stroke="white"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M18.9998 16.3333C18.9998 16.702 18.7012 17 18.3332 17C17.9652 17 17.6665 16.702 17.6665 16.3333C17.6665 15.9647 17.9652 15.6667 18.3332 15.6667C18.7012 15.6667 18.9998 15.9647 18.9998 16.3333Z"
            fill="white"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16.3333 13.6667C16.3333 14.0353 16.0347 14.3333 15.6667 14.3333C15.2987 14.3333 15 14.0353 15 13.6667C15 13.298 15.2987 13 15.6667 13C16.0347 13 16.3333 13.298 16.3333 13.6667Z"
            fill="white"
          />
        </svg>
      );
    case "twitter":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 25 22"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24.8862 3.36304C24.0897 3.73285 23.2078 3.93198 22.3544 4.07421C22.7527 4.01732 23.3501 3.2777 23.6061 2.96478C23.9759 2.50963 24.2888 1.99759 24.4311 1.42865V1.28641C24.3742 1.25797 24.3457 1.28641 24.2888 1.28641C23.3216 1.79846 22.3544 2.16827 21.3019 2.42429C21.2166 2.45274 21.1597 2.42429 21.1028 2.3674C21.0174 2.28206 20.9321 2.16827 20.8467 2.11137C20.3916 1.74156 19.9364 1.42865 19.3959 1.22952C18.6848 0.945049 17.9167 0.831261 17.1771 0.859708C16.4375 0.916602 15.7263 1.11573 15.072 1.45709C14.4177 1.79846 13.8203 2.28206 13.3652 2.851C12.8816 3.44838 12.5402 4.15956 12.3411 4.89918C12.1704 5.61035 12.1704 6.32152 12.2842 7.06115C12.3127 7.17493 12.2842 7.20338 12.1704 7.17493C8.04561 6.5491 4.63197 5.09831 1.87262 1.94069C1.75883 1.79846 1.67349 1.79846 1.58815 1.94069C0.36493 3.7613 0.962316 6.66289 2.47001 8.11368C2.66913 8.31281 2.86826 8.48349 3.09584 8.68262C3.0105 8.71107 2.01485 8.59728 1.10455 8.11368C0.990763 8.02834 0.933869 8.08524 0.905422 8.22747C0.905422 8.4266 0.905422 8.59728 0.933869 8.82486C1.16144 10.6739 2.44156 12.3807 4.17682 13.035C4.37595 13.1203 4.60353 13.2057 4.8311 13.2341C4.43285 13.3195 4.03459 13.3764 2.89671 13.291C2.75447 13.2626 2.69758 13.3479 2.75447 13.4617C3.60788 15.7944 5.45694 16.5055 6.85084 16.8753C7.04997 16.9038 7.22065 16.9038 7.41978 16.9607L7.39133 16.9891C6.93618 17.7003 5.34315 18.2124 4.60353 18.4684C3.26652 18.952 1.78728 19.1511 0.36493 19.0089C0.137354 18.9804 0.0804602 18.9804 0.0235662 19.0089C-0.0333277 19.0373 0.0235662 19.0942 0.0804602 19.1511C0.36493 19.3502 0.677846 19.5209 0.962316 19.6632C1.87262 20.1467 2.81137 20.5166 3.80701 20.801C8.89902 22.2234 14.6453 21.1708 18.4856 17.3589C21.501 14.372 22.5536 10.2472 22.5536 6.1224C22.5536 5.95171 22.7527 5.86637 22.8665 5.78103C23.663 5.18365 24.2888 4.50092 24.8578 3.7044C25 3.53372 25 3.36304 25 3.30615V3.2777C25 3.22081 25 3.22081 24.8862 3.2777V3.36304Z"
            fill={color}
          />
        </svg>
      );
    case "instagram":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 0.608429C8.7408 0.608429 8.3328 0.622029 7.0528 0.680429C5.7752 0.738829 4.9024 0.942029 4.1392 1.23883C3.3392 1.53963 2.6136 2.01163 2.0136 2.62283C1.40338 3.22214 0.931087 3.94723 0.6296 4.74763C0.3344 5.51083 0.1304 6.38443 0.072 7.66203C0.0144 8.94123 0 9.34843 0 12.6084C0 15.8684 0.0136 16.2756 0.072 17.5556C0.1304 18.8332 0.3336 19.706 0.6304 20.4692C0.9312 21.2692 1.4032 21.9948 2.0144 22.5948C2.61372 23.205 3.33881 23.6773 4.1392 23.9788C4.9024 24.2748 5.7752 24.478 7.0528 24.5364C8.3328 24.5948 8.7408 24.6084 12 24.6084C15.2592 24.6084 15.6672 24.5948 16.9472 24.5364C18.2248 24.478 19.0976 24.2748 19.8608 23.978C20.6608 23.6772 21.3864 23.2052 21.9864 22.594C22.5966 21.9947 23.0689 21.2696 23.3704 20.4692C23.6664 19.706 23.8696 18.8332 23.928 17.5556C23.9864 16.2756 24 15.8676 24 12.6084C24 9.34923 23.9864 8.94123 23.928 7.66123C23.8696 6.38363 23.6664 5.51083 23.3696 4.74763C23.0683 3.94688 22.596 3.22149 21.9856 2.62203C21.3863 2.01181 20.6612 1.53952 19.8608 1.23803C19.0976 0.942829 18.224 0.738829 16.9464 0.680429C15.6672 0.622829 15.26 0.608429 12 0.608429ZM12 2.77083C15.204 2.77083 15.584 2.78283 16.8496 2.84043C18.0192 2.89403 18.6544 3.08843 19.0776 3.25403C19.6376 3.47083 20.0376 3.73163 20.4576 4.15083C20.8776 4.57083 21.1376 4.97083 21.3544 5.53083C21.5192 5.95403 21.7144 6.58923 21.768 7.75883C21.8256 9.02443 21.8376 9.40443 21.8376 12.6084C21.8376 15.8124 21.8256 16.1924 21.768 17.458C21.7144 18.6276 21.52 19.2628 21.3544 19.686C21.1623 20.2073 20.8559 20.6788 20.4576 21.066C20.0705 21.4644 19.5989 21.7709 19.0776 21.9628C18.6544 22.1276 18.0192 22.3228 16.8496 22.3764C15.584 22.434 15.2048 22.446 12 22.446C8.7952 22.446 8.416 22.434 7.1504 22.3764C5.9808 22.3228 5.3456 22.1284 4.9224 21.9628C4.40116 21.7708 3.92961 21.4643 3.5424 21.066C3.14414 20.6788 2.8377 20.2072 2.6456 19.686C2.4808 19.2628 2.2856 18.6276 2.232 17.458C2.1744 16.1924 2.1624 15.8124 2.1624 12.6084C2.1624 9.40443 2.1744 9.02443 2.232 7.75883C2.2856 6.58923 2.48 5.95403 2.6456 5.53083C2.8624 4.97083 3.1232 4.57083 3.5424 4.15083C3.92955 3.75247 4.40113 3.44601 4.9224 3.25403C5.3456 3.08923 5.9808 2.89403 7.1504 2.84043C8.416 2.78283 8.796 2.77083 12 2.77083Z"
            fill="#2545C3"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 16.6124C11.4742 16.6124 10.9535 16.5089 10.4678 16.3076C9.98197 16.1064 9.54057 15.8115 9.16876 15.4397C8.79696 15.0679 8.50203 14.6265 8.30081 14.1407C8.09959 13.6549 7.99602 13.1342 7.99602 12.6084C7.99602 12.0826 8.09959 11.562 8.30081 11.0762C8.50203 10.5904 8.79696 10.149 9.16876 9.77717C9.54057 9.40537 9.98197 9.11044 10.4678 8.90922C10.9535 8.708 11.4742 8.60443 12 8.60443C13.0619 8.60443 14.0804 9.02628 14.8313 9.77717C15.5822 10.5281 16.004 11.5465 16.004 12.6084C16.004 13.6704 15.5822 14.6888 14.8313 15.4397C14.0804 16.1906 13.0619 16.6124 12 16.6124ZM12 6.44043C10.3642 6.44043 8.79531 7.09027 7.63858 8.24699C6.48186 9.40372 5.83202 10.9726 5.83202 12.6084C5.83202 14.2443 6.48186 15.8131 7.63858 16.9699C8.79531 18.1266 10.3642 18.7764 12 18.7764C13.6359 18.7764 15.2047 18.1266 16.3615 16.9699C17.5182 15.8131 18.168 14.2443 18.168 12.6084C18.168 10.9726 17.5182 9.40372 16.3615 8.24699C15.2047 7.09027 13.6359 6.44043 12 6.44043ZM19.9624 6.32843C19.9624 6.71511 19.8088 7.08596 19.5354 7.35939C19.262 7.63282 18.8911 7.78643 18.5044 7.78643C18.1177 7.78643 17.7469 7.63282 17.4735 7.35939C17.2 7.08596 17.0464 6.71511 17.0464 6.32843C17.0464 5.94174 17.2 5.5709 17.4735 5.29747C17.7469 5.02404 18.1177 4.87043 18.5044 4.87043C18.8911 4.87043 19.262 5.02404 19.5354 5.29747C19.8088 5.5709 19.9624 5.94174 19.9624 6.32843Z"
            fill="#2545C3"
          />
          <rect
            x="2"
            y="2.60843"
            width="20"
            height="20"
            rx="2"
            fill="#2545C3"
          />
          <circle cx="12" cy="12.6084" r="5" stroke="white" strokeWidth="2" />
          <circle cx="18.5" cy="6.10843" r="1.5" fill="white" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 25 25"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7.05219 20.6982L7.47532 20.945C9.0268 21.8618 10.7898 22.3554 12.5882 22.3554C18.1241 22.3554 22.6023 17.8773 22.6023 12.3413C22.6023 6.80536 18.1241 2.32722 12.5882 2.32722C7.05219 2.32722 2.57405 6.80536 2.57405 12.3413C2.57405 14.1749 3.0677 15.9732 4.05501 17.5247L4.30183 17.9478L3.31453 21.6855L7.05219 20.6629V20.6982ZM17.1721 14.0691C16.6784 13.7518 16.0085 13.4344 15.409 13.6812C14.9506 13.8575 14.6685 14.598 14.3512 14.9506C14.2102 15.1269 13.9986 15.1622 13.787 15.0917C12.0592 14.4217 10.7546 13.2581 9.80254 11.6714C9.62623 11.4245 9.66149 11.2482 9.87306 11.0014C10.1551 10.6488 10.5078 10.2609 10.6135 9.8378C10.6841 9.37941 10.4725 8.85049 10.2962 8.42736C10.0494 7.89845 9.80254 7.15797 9.27363 6.87588C8.77997 6.59379 8.18054 6.7701 7.7574 7.08745C7.01693 7.68688 6.66432 8.63893 6.66432 9.55571C6.66432 9.80254 6.69958 10.0846 6.7701 10.3315C6.91114 10.9309 7.19323 11.5303 7.51058 12.0592C7.7574 12.4824 8.00423 12.8702 8.28632 13.2581C9.2031 14.5275 10.3667 15.5853 11.6714 16.3963C12.3413 16.8195 13.0465 17.1721 13.787 17.4189C14.6333 17.701 15.3738 17.9831 16.2553 17.8068C17.2073 17.6305 18.1241 17.031 18.4767 16.1495C18.5825 15.8674 18.653 15.5853 18.5825 15.3032C18.4415 14.7038 17.6657 14.3865 17.2073 14.1044L17.1721 14.0691ZM0 25L1.79831 18.3004C0.77574 16.4669 0.246827 14.4217 0.246827 12.3413C0.246827 5.53597 5.78279 0 12.5882 0C19.3935 0 24.9295 5.53597 24.9295 12.3413C24.9295 19.1467 19.3935 24.6827 12.5882 24.6827C10.543 24.6827 8.53314 24.1537 6.73484 23.2017L0 25H0Z"
            fill={color}
          />
        </svg>
      );

    case "residential":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 22.5801H22"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2.9502 22.5803L3.00019 10.5503C3.00019 9.94031 3.2902 9.36036 3.7702 8.98036L10.7702 3.53035C11.4902 2.97035 12.5002 2.97035 13.2302 3.53035L20.2302 8.97035C20.7202 9.35035 21.0002 9.93031 21.0002 10.5503V22.5803"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinejoin="round"
          />
          <path
            d="M13 17.5801H11C10.17 17.5801 9.5 18.2501 9.5 19.0801V22.5801H14.5V19.0801C14.5 18.2501 13.83 17.5801 13 17.5801Z"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.3301H7.5C6.95 14.3301 6.5 13.8801 6.5 13.3301V11.8301C6.5 11.2801 6.95 10.8301 7.5 10.8301H9.5C10.05 10.8301 10.5 11.2801 10.5 11.8301V13.3301C10.5 13.8801 10.05 14.3301 9.5 14.3301Z"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinejoin="round"
          />
          <path
            d="M16.5 14.3301H14.5C13.95 14.3301 13.5 13.8801 13.5 13.3301V11.8301C13.5 11.2801 13.95 10.8301 14.5 10.8301H16.5C17.05 10.8301 17.5 11.2801 17.5 11.8301V13.3301C17.5 13.8801 17.05 14.3301 16.5 14.3301Z"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinejoin="round"
          />
          <path
            d="M19.0003 7.58008L18.9703 4.58008H14.5703"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "messages":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11.3359 14.1666H4.66927C2.23594 14.1666 0.835938 12.7666 0.835938 10.3333V5.66659C0.835938 3.23325 2.23594 1.83325 4.66927 1.83325H11.3359C13.7693 1.83325 15.1693 3.23325 15.1693 5.66659V10.3333C15.1693 12.7666 13.7693 14.1666 11.3359 14.1666ZM4.66927 2.83325C2.7626 2.83325 1.83594 3.75992 1.83594 5.66659V10.3333C1.83594 12.2399 2.7626 13.1666 4.66927 13.1666H11.3359C13.2426 13.1666 14.1693 12.2399 14.1693 10.3333V5.66659C14.1693 3.75992 13.2426 2.83325 11.3359 2.83325H4.66927Z"
            fill={color}
          />
          <path
            d="M7.9992 8.57998C7.4392 8.57998 6.87254 8.40665 6.4392 8.05331L4.35253 6.38665C4.1392 6.21331 4.0992 5.89998 4.27254 5.68665C4.44587 5.47331 4.75921 5.43332 4.97254 5.60665L7.0592 7.27332C7.56587 7.67998 8.42586 7.67998 8.93253 7.27332L11.0192 5.60665C11.2325 5.43332 11.5525 5.46665 11.7192 5.68665C11.8925 5.89998 11.8592 6.21998 11.6392 6.38665L9.55254 8.05331C9.12587 8.40665 8.5592 8.57998 7.9992 8.57998Z"
            fill={color}
          />
        </svg>
      );
    case "messagesFill":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 2.43018H7C4 2.43018 2 4.43018 2 7.43018V13.4302C2 16.4302 4 18.4302 7 18.4302V20.5602C7 21.3602 7.89 21.8402 8.55 21.3902L13 18.4302H17C20 18.4302 22 16.4302 22 13.4302V7.43018C22 4.43018 20 2.43018 17 2.43018ZM12 14.6002C11.58 14.6002 11.25 14.2602 11.25 13.8502C11.25 13.4402 11.58 13.1002 12 13.1002C12.42 13.1002 12.75 13.4402 12.75 13.8502C12.75 14.2602 12.42 14.6002 12 14.6002ZM13.26 10.4502C12.87 10.7102 12.75 10.8802 12.75 11.1602V11.3702C12.75 11.7802 12.41 12.1202 12 12.1202C11.59 12.1202 11.25 11.7802 11.25 11.3702V11.1602C11.25 10.0002 12.1 9.43018 12.42 9.21018C12.79 8.96018 12.91 8.79018 12.91 8.53018C12.91 8.03018 12.5 7.62018 12 7.62018C11.5 7.62018 11.09 8.03018 11.09 8.53018C11.09 8.94018 10.75 9.28018 10.34 9.28018C9.93 9.28018 9.59 8.94018 9.59 8.53018C9.59 7.20018 10.67 6.12018 12 6.12018C13.33 6.12018 14.41 7.20018 14.41 8.53018C14.41 9.67018 13.57 10.2402 13.26 10.4502Z"
            fill="#3D3069"
          />
        </svg>
      );
    case "helpStroke":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 18.9302H13L8.54999 21.8902C7.88999 22.3302 7 21.8602 7 21.0602V18.9302C4 18.9302 2 16.9302 2 13.9302V7.93018C2 4.93018 4 2.93018 7 2.93018H17C20 2.93018 22 4.93018 22 7.93018V13.9302C22 16.9302 20 18.9302 17 18.9302Z"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.9998 11.8599V11.6499C11.9998 10.9699 12.4198 10.6099 12.8398 10.3199C13.2498 10.0399 13.6598 9.6799 13.6598 9.0199C13.6598 8.0999 12.9198 7.35986 11.9998 7.35986C11.0798 7.35986 10.3398 8.0999 10.3398 9.0199"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.9955 14.25H12.0045"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "helpFill":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 2.43018H7C4 2.43018 2 4.43018 2 7.43018V13.4302C2 16.4302 4 18.4302 7 18.4302V20.5602C7 21.3602 7.89 21.8402 8.55 21.3902L13 18.4302H17C20 18.4302 22 16.4302 22 13.4302V7.43018C22 4.43018 20 2.43018 17 2.43018ZM12 14.6002C11.58 14.6002 11.25 14.2602 11.25 13.8502C11.25 13.4402 11.58 13.1002 12 13.1002C12.42 13.1002 12.75 13.4402 12.75 13.8502C12.75 14.2602 12.42 14.6002 12 14.6002ZM13.26 10.4502C12.87 10.7102 12.75 10.8802 12.75 11.1602V11.3702C12.75 11.7802 12.41 12.1202 12 12.1202C11.59 12.1202 11.25 11.7802 11.25 11.3702V11.1602C11.25 10.0002 12.1 9.43018 12.42 9.21018C12.79 8.96018 12.91 8.79018 12.91 8.53018C12.91 8.03018 12.5 7.62018 12 7.62018C11.5 7.62018 11.09 8.03018 11.09 8.53018C11.09 8.94018 10.75 9.28018 10.34 9.28018C9.93 9.28018 9.59 8.94018 9.59 8.53018C9.59 7.20018 10.67 6.12018 12 6.12018C13.33 6.12018 14.41 7.20018 14.41 8.53018C14.41 9.67018 13.57 10.2402 13.26 10.4502Z"
            // stroke={color}
          />
        </svg>
      );
    case "bellFill":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19.3419 14.49L18.3419 12.83C18.1319 12.46 17.9419 11.76 17.9419 11.35V8.82C17.9419 6.47 16.5619 4.44 14.5719 3.49C14.0519 2.57 13.0919 2 11.9919 2C10.9019 2 9.9219 2.59 9.4019 3.52C7.4519 4.49 6.1019 6.5 6.1019 8.82V11.35C6.1019 11.76 5.9119 12.46 5.7019 12.82L4.6919 14.49C4.2919 15.16 4.2019 15.9 4.4519 16.58C4.6919 17.25 5.2619 17.77 6.0019 18.02C7.9419 18.68 9.9819 19 12.0219 19C14.0619 19 16.1019 18.68 18.0419 18.03C18.7419 17.8 19.2819 17.27 19.5419 16.58C19.8019 15.89 19.7319 15.13 19.3419 14.49Z"
            fill={color}
          />
          <path
            d="M14.8297 20.01C14.4097 21.17 13.2997 22 11.9997 22C11.2097 22 10.4297 21.68 9.87969 21.11C9.55969 20.81 9.31969 20.41 9.17969 20C9.30969 20.02 9.43969 20.03 9.57969 20.05C9.80969 20.08 10.0497 20.11 10.2897 20.13C10.8597 20.18 11.4397 20.21 12.0197 20.21C12.5897 20.21 13.1597 20.18 13.7197 20.13C13.9297 20.11 14.1397 20.1 14.3397 20.07C14.4997 20.05 14.6597 20.03 14.8297 20.01Z"
            fill={color}
          />
        </svg>
      );
    case "bellStroke":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.0199 20.5299C9.68987 20.5299 7.35987 20.1599 5.14987 19.4199C4.30987 19.1299 3.66987 18.5399 3.38987 17.7699C3.09987 16.9999 3.19987 16.1499 3.65987 15.3899L4.80987 13.4799C5.04987 13.0799 5.26987 12.2799 5.26987 11.8099V8.91992C5.26987 5.19992 8.29987 2.16992 12.0199 2.16992C15.7399 2.16992 18.7699 5.19992 18.7699 8.91992V11.8099C18.7699 12.2699 18.9899 13.0799 19.2299 13.4899L20.3699 15.3899C20.7999 16.1099 20.8799 16.9799 20.5899 17.7699C20.2999 18.5599 19.6699 19.1599 18.8799 19.4199C16.6799 20.1599 14.3499 20.5299 12.0199 20.5299ZM12.0199 3.66992C9.12987 3.66992 6.76987 6.01992 6.76987 8.91992V11.8099C6.76987 12.5399 6.46987 13.6199 6.09987 14.2499L4.94987 16.1599C4.72987 16.5299 4.66987 16.9199 4.79987 17.2499C4.91987 17.5899 5.21987 17.8499 5.62987 17.9899C9.80987 19.3899 14.2399 19.3899 18.4199 17.9899C18.7799 17.8699 19.0599 17.5999 19.1899 17.2399C19.3199 16.8799 19.2899 16.4899 19.0899 16.1599L17.9399 14.2499C17.5599 13.5999 17.2699 12.5299 17.2699 11.7999V8.91992C17.2699 6.01992 14.9199 3.66992 12.0199 3.66992Z"
            fill={color}
          />
          <path
            d="M13.8806 3.94018C13.8106 3.94018 13.7406 3.93018 13.6706 3.91018C13.3806 3.83018 13.1006 3.77018 12.8306 3.73018C11.9806 3.62018 11.1606 3.68018 10.3906 3.91018C10.1106 4.00018 9.8106 3.91018 9.6206 3.70018C9.4306 3.49018 9.3706 3.19018 9.4806 2.92018C9.8906 1.87018 10.8906 1.18018 12.0306 1.18018C13.1706 1.18018 14.1706 1.86018 14.5806 2.92018C14.6806 3.19018 14.6306 3.49018 14.4406 3.70018C14.2906 3.86018 14.0806 3.94018 13.8806 3.94018Z"
            fill={color}
          />
          <path
            d="M12.0195 22.8101C11.0295 22.8101 10.0695 22.4101 9.36953 21.7101C8.66953 21.0101 8.26953 20.0501 8.26953 19.0601H9.76953C9.76953 19.6501 10.0095 20.2301 10.4295 20.6501C10.8495 21.0701 11.4295 21.3101 12.0195 21.3101C13.2595 21.3101 14.2695 20.3001 14.2695 19.0601H15.7695C15.7695 21.1301 14.0895 22.8101 12.0195 22.8101Z"
            fill={color}
          />
        </svg>
      );
    case "profileCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M33 18C33 9.735 26.265 3 18 3C9.735 3 3 9.735 3 18C3 22.35 4.875 26.265 7.845 29.01C7.845 29.025 7.845 29.025 7.83 29.04C7.98 29.19 8.16 29.31 8.31 29.445C8.4 29.52 8.475 29.595 8.565 29.655C8.835 29.88 9.135 30.09 9.42 30.3C9.525 30.375 9.615 30.435 9.72 30.51C10.005 30.705 10.305 30.885 10.62 31.05C10.725 31.11 10.845 31.185 10.95 31.245C11.25 31.41 11.565 31.56 11.895 31.695C12.015 31.755 12.135 31.815 12.255 31.86C12.585 31.995 12.915 32.115 13.245 32.22C13.365 32.265 13.485 32.31 13.605 32.34C13.965 32.445 14.325 32.535 14.685 32.625C14.79 32.655 14.895 32.685 15.015 32.7C15.435 32.79 15.855 32.85 16.29 32.895C16.35 32.895 16.41 32.91 16.47 32.925C16.98 32.97 17.49 33 18 33C18.51 33 19.02 32.97 19.515 32.925C19.575 32.925 19.635 32.91 19.695 32.895C20.13 32.85 20.55 32.79 20.97 32.7C21.075 32.685 21.18 32.64 21.3 32.625C21.66 32.535 22.035 32.46 22.38 32.34C22.5 32.295 22.62 32.25 22.74 32.22C23.07 32.1 23.415 31.995 23.73 31.86C23.85 31.815 23.97 31.755 24.09 31.695C24.405 31.56 24.72 31.41 25.035 31.245C25.155 31.185 25.26 31.11 25.365 31.05C25.665 30.87 25.965 30.705 26.265 30.51C26.37 30.45 26.46 30.375 26.565 30.3C26.865 30.09 27.15 29.88 27.42 29.655C27.51 29.58 27.585 29.505 27.675 29.445C27.84 29.31 28.005 29.175 28.155 29.04C28.155 29.025 28.155 29.025 28.14 29.01C31.125 26.265 33 22.35 33 18ZM25.41 25.455C21.345 22.725 14.685 22.725 10.59 25.455C9.93 25.89 9.39 26.4 8.94 26.955C6.66 24.645 5.25 21.48 5.25 18C5.25 10.965 10.965 5.25 18 5.25C25.035 5.25 30.75 10.965 30.75 18C30.75 21.48 29.34 24.645 27.06 26.955C26.625 26.4 26.07 25.89 25.41 25.455Z"
            fill={color}
          />
          <path
            d="M18 10.3945C14.895 10.3945 12.375 12.9145 12.375 16.0195C12.375 19.0645 14.76 21.5395 17.925 21.6295C17.97 21.6295 18.03 21.6295 18.06 21.6295C18.09 21.6295 18.135 21.6295 18.165 21.6295C18.18 21.6295 18.195 21.6295 18.195 21.6295C21.225 21.5245 23.61 19.0645 23.625 16.0195C23.625 12.9145 21.105 10.3945 18 10.3945Z"
            fill={color}
          />
        </svg>
      );

    case "judge":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20.01 19.26C19.82 19.26 19.63 19.19 19.48 19.04L14.53 14.09C14.24 13.8 14.24 13.32 14.53 13.03C14.82 12.74 15.3 12.74 15.59 13.03L20.54 17.98C20.83 18.27 20.83 18.75 20.54 19.04C20.39 19.19 20.2 19.26 20.01 19.26Z"
            fill={color}
          />
          <path
            d="M10.1114 18.43C9.38141 18.43 8.68141 18.14 8.17141 17.62L3.93141 13.38C2.86141 12.31 2.86141 10.56 3.93141 9.49003L11.0014 2.42005C12.0714 1.35005 13.8214 1.35005 14.8914 2.42005L19.1314 6.66004C19.6514 7.18004 19.9414 7.87005 19.9414 8.60005C19.9414 9.33005 19.6514 10.03 19.1314 10.54L12.0614 17.61C11.5414 18.15 10.8514 18.43 10.1114 18.43ZM12.9414 3.12004C12.6214 3.12004 12.3014 3.24003 12.0614 3.49003L4.99142 10.56C4.50142 11.05 4.50142 11.84 4.99142 12.33L9.23141 16.57C9.70141 17.04 10.5214 17.04 11.0014 16.57L18.0714 9.50004C18.3114 9.26004 18.4414 8.95004 18.4414 8.62004C18.4414 8.29004 18.3114 7.97003 18.0714 7.74003L13.8314 3.50004C13.5814 3.24004 13.2614 3.12004 12.9414 3.12004Z"
            fill={color}
          />
          <path
            d="M8 21.75H2C1.59 21.75 1.25 21.41 1.25 21C1.25 20.59 1.59 20.25 2 20.25H8C8.41 20.25 8.75 20.59 8.75 21C8.75 21.41 8.41 21.75 8 21.75Z"
            fill={color}
          />
          <path
            d="M13.63 15.74C13.44 15.74 13.25 15.67 13.1 15.52L6.03 8.44998C5.74 8.15998 5.74 7.67999 6.03 7.38999C6.32 7.09999 6.8 7.09999 7.09 7.38999L14.16 14.46C14.45 14.75 14.45 15.23 14.16 15.52C14.02 15.67 13.82 15.74 13.63 15.74Z"
            fill={color}
          />
        </svg>
      );
    case "growUp":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 19 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M13.7501 0H18.3041L18.4041 0.0139999L18.5031 0.0420001L18.5631 0.0680001C18.6431 0.102 18.7161 0.153 18.7821 0.218L18.8221 0.262L18.8661 0.319L18.9201 0.409L18.9591 0.499L18.9781 0.563L18.9921 0.627L19.0011 0.722V5.254C19.001 5.44402 18.9288 5.62694 18.7991 5.76579C18.6694 5.90464 18.4918 5.98907 18.3022 6.00203C18.1126 6.01498 17.9252 5.95548 17.7778 5.83557C17.6304 5.71565 17.534 5.54425 17.5081 5.356L17.5011 5.254V2.559L11.0611 8.999C10.9341 9.12602 10.7657 9.20325 10.5866 9.21664C10.4075 9.23004 10.2295 9.17871 10.0851 9.072L10.0011 9L6.97106 6.09L1.28106 11.779C1.14723 11.9132 0.967569 11.9917 0.778185 11.9989C0.588801 12.006 0.403743 11.9412 0.260218 11.8174C0.116693 11.6936 0.0253433 11.5201 0.00453598 11.3317C-0.0162713 11.1434 0.0350066 10.9541 0.14806 10.802L0.22106 10.718L6.44106 4.498C6.56817 4.37113 6.73659 4.29409 6.9157 4.28088C7.0948 4.26766 7.27271 4.31916 7.41706 4.426L7.50106 4.498L10.5311 7.408L16.4391 1.5H13.7491C13.568 1.49975 13.3931 1.43401 13.2568 1.3149C13.1204 1.1958 13.0317 1.03138 13.0071 0.852L13.0001 0.75C13.0001 0.568762 13.0657 0.393658 13.1848 0.257069C13.304 0.120481 13.4685 0.0316483 13.6481 0.00699997L13.7501 0ZM0.75106 15C0.949972 15 1.14074 15.079 1.28139 15.2197C1.42204 15.3603 1.50106 15.5511 1.50106 15.75V19.25C1.50106 19.4489 1.42204 19.6397 1.28139 19.7803C1.14074 19.921 0.949972 20 0.75106 20C0.552147 20 0.361382 19.921 0.220729 19.7803C0.0800771 19.6397 0.0010596 19.4489 0.0010596 19.25V15.75C0.0010596 15.5511 0.0800771 15.3603 0.220729 15.2197C0.361382 15.079 0.552147 15 0.75106 15ZM6.50106 11.75C6.50106 11.5511 6.42204 11.3603 6.28139 11.2197C6.14074 11.079 5.94997 11 5.75106 11C5.55215 11 5.36138 11.079 5.22073 11.2197C5.08008 11.3603 5.00106 11.5511 5.00106 11.75V19.25C5.00106 19.4489 5.08008 19.6397 5.22073 19.7803C5.36138 19.921 5.55215 20 5.75106 20C5.94997 20 6.14074 19.921 6.28139 19.7803C6.42204 19.6397 6.50106 19.4489 6.50106 19.25V11.75ZM10.7511 13C10.95 13 11.1407 13.079 11.2814 13.2197C11.422 13.3603 11.5011 13.5511 11.5011 13.75V19.25C11.5011 19.4489 11.422 19.6397 11.2814 19.7803C11.1407 19.921 10.95 20 10.7511 20C10.5521 20 10.3614 19.921 10.2207 19.7803C10.0801 19.6397 10.0011 19.4489 10.0011 19.25V13.75C10.0011 13.5511 10.0801 13.3603 10.2207 13.2197C10.3614 13.079 10.5521 13 10.7511 13ZM16.5011 8.75C16.5011 8.55109 16.422 8.36032 16.2814 8.21967C16.1407 8.07902 15.95 8 15.7511 8C15.5521 8 15.3614 8.07902 15.2207 8.21967C15.0801 8.36032 15.0011 8.55109 15.0011 8.75V19.25C15.0011 19.4489 15.0801 19.6397 15.2207 19.7803C15.3614 19.921 15.5521 20 15.7511 20C15.95 20 16.1407 19.921 16.2814 19.7803C16.422 19.6397 16.5011 19.4489 16.5011 19.25V8.75Z"
            fill={color}
          />
        </svg>
      );
    case "card-send":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 25 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 9.74976H2.5C2.09 9.74976 1.75 9.40976 1.75 8.99976C1.75 8.58976 2.09 8.24976 2.5 8.24976H15C15.41 8.24976 15.75 8.58976 15.75 8.99976C15.75 9.40976 15.41 9.74976 15 9.74976Z"
            fill={color}
          />
          <path
            d="M8.5 17.75H6.5C6.09 17.75 5.75 17.41 5.75 17C5.75 16.59 6.09 16.25 6.5 16.25H8.5C8.91 16.25 9.25 16.59 9.25 17C9.25 17.41 8.91 17.75 8.5 17.75Z"
            fill={color}
          />
          <path
            d="M15 17.75H11C10.59 17.75 10.25 17.41 10.25 17C10.25 16.59 10.59 16.25 11 16.25H15C15.41 16.25 15.75 16.59 15.75 17C15.75 17.41 15.41 17.75 15 17.75Z"
            fill={color}
          />
          <path
            d="M18.06 21.7502H6.94C2.96 21.7502 1.75 20.5502 1.75 16.6102V8.39024C1.75 4.45024 2.96 3.25024 6.94 3.25024H15C15.41 3.25024 15.75 3.59024 15.75 4.00024C15.75 4.41024 15.41 4.75024 15 4.75024H6.94C3.8 4.75024 3.25 5.29024 3.25 8.39024V16.6002C3.25 19.7002 3.8 20.2402 6.94 20.2402H18.05C21.19 20.2402 21.74 19.7002 21.74 16.6002V14.5202C21.74 14.1102 22.08 13.7702 22.49 13.7702C22.9 13.7702 23.24 14.1102 23.24 14.5202V16.6002C23.25 20.5502 22.04 21.7502 18.06 21.7502Z"
            fill={color}
          />
          <path
            d="M20.5 10.7516C20.09 10.7516 19.75 10.4116 19.75 10.0016V4.00165C19.75 3.70165 19.93 3.42165 20.21 3.31165C20.49 3.20165 20.81 3.26165 21.03 3.47165L23.03 5.47165C23.32 5.76165 23.32 6.24165 23.03 6.53165C22.74 6.82165 22.26 6.82165 21.97 6.53165L21.25 5.81165V10.0016C21.25 10.4116 20.91 10.7516 20.5 10.7516Z"
            fill={color}
          />
          <path
            d="M18.4975 6.75141C18.3075 6.75141 18.1175 6.68141 17.9675 6.53141C17.6775 6.24141 17.6775 5.76141 17.9675 5.47141L19.9675 3.47141C20.2575 3.18141 20.7375 3.18141 21.0275 3.47141C21.3175 3.76141 21.3175 4.24141 21.0275 4.53141L19.0275 6.53141C18.8775 6.68141 18.6875 6.75141 18.4975 6.75141Z"
            fill={color}
          />
        </svg>
      );
    case "card-receive":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 25 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 9.74902H2.5C2.09 9.74902 1.75 9.40902 1.75 8.99902C1.75 8.58902 2.09 8.24902 2.5 8.24902H15C15.41 8.24902 15.75 8.58902 15.75 8.99902C15.75 9.40902 15.41 9.74902 15 9.74902Z"
            fill={color}
          />
          <path
            d="M8.5 17.75H6.5C6.09 17.75 5.75 17.41 5.75 17C5.75 16.59 6.09 16.25 6.5 16.25H8.5C8.91 16.25 9.25 16.59 9.25 17C9.25 17.41 8.91 17.75 8.5 17.75Z"
            fill={color}
          />
          <path
            d="M15 17.75H11C10.59 17.75 10.25 17.41 10.25 17C10.25 16.59 10.59 16.25 11 16.25H15C15.41 16.25 15.75 16.59 15.75 17C15.75 17.41 15.41 17.75 15 17.75Z"
            fill={color}
          />
          <path
            d="M18.06 21.751H6.94C2.96 21.751 1.75 20.551 1.75 16.611V8.39098C1.75 4.45098 2.96 3.25098 6.94 3.25098H15C15.41 3.25098 15.75 3.59098 15.75 4.00098C15.75 4.41098 15.41 4.75098 15 4.75098H6.94C3.8 4.75098 3.25 5.29098 3.25 8.39098V16.601C3.25 19.701 3.8 20.241 6.94 20.241H18.05C21.19 20.241 21.74 19.701 21.74 16.601V14.521C21.74 14.111 22.08 13.771 22.49 13.771C22.9 13.771 23.24 14.111 23.24 14.521V16.601C23.25 20.551 22.04 21.751 18.06 21.751Z"
            fill={color}
          />
          <path
            d="M20.5 10.751C20.4 10.751 20.31 10.731 20.21 10.691C19.93 10.571 19.75 10.301 19.75 10.001V4.00098C19.75 3.59098 20.09 3.25098 20.5 3.25098C20.91 3.25098 21.25 3.59098 21.25 4.00098V8.19098L21.97 7.47098C22.26 7.18098 22.74 7.18098 23.03 7.47098C23.32 7.76098 23.32 8.24098 23.03 8.53098L21.03 10.531C20.89 10.671 20.7 10.751 20.5 10.751Z"
            fill={color}
          />
          <path
            d="M20.5014 10.7504C20.3114 10.7504 20.1214 10.6804 19.9714 10.5304L17.9714 8.53043C17.6814 8.24043 17.6814 7.76043 17.9714 7.47043C18.2614 7.18043 18.7414 7.18043 19.0314 7.47043L21.0314 9.47043C21.3214 9.76043 21.3214 10.2404 21.0314 10.5304C20.8814 10.6804 20.6914 10.7504 20.5014 10.7504Z"
            fill={color}
          />
        </svg>
      );
    case "info":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.9987 15.1668C4.04536 15.1668 0.832031 11.9535 0.832031 8.00016C0.832031 4.04683 4.04536 0.833496 7.9987 0.833496C11.952 0.833496 15.1654 4.04683 15.1654 8.00016C15.1654 11.9535 11.952 15.1668 7.9987 15.1668ZM7.9987 1.8335C4.5987 1.8335 1.83203 4.60016 1.83203 8.00016C1.83203 11.4002 4.5987 14.1668 7.9987 14.1668C11.3987 14.1668 14.1654 11.4002 14.1654 8.00016C14.1654 4.60016 11.3987 1.8335 7.9987 1.8335Z"
            fill={color}
          />
          <path
            d="M8 9.16683C7.72667 9.16683 7.5 8.94016 7.5 8.66683V5.3335C7.5 5.06016 7.72667 4.8335 8 4.8335C8.27333 4.8335 8.5 5.06016 8.5 5.3335V8.66683C8.5 8.94016 8.27333 9.16683 8 9.16683Z"
            fill={color}
          />
          <path
            d="M7.9987 11.3334C7.91203 11.3334 7.82536 11.3134 7.74536 11.2801C7.66536 11.2468 7.59203 11.2001 7.52536 11.1401C7.46536 11.0734 7.4187 11.0068 7.38536 10.9201C7.35203 10.8401 7.33203 10.7534 7.33203 10.6668C7.33203 10.5801 7.35203 10.4934 7.38536 10.4134C7.4187 10.3334 7.46536 10.2601 7.52536 10.1934C7.59203 10.1334 7.66536 10.0868 7.74536 10.0534C7.90536 9.98675 8.09203 9.98675 8.25203 10.0534C8.33203 10.0868 8.40536 10.1334 8.47203 10.1934C8.53203 10.2601 8.5787 10.3334 8.61203 10.4134C8.64536 10.4934 8.66536 10.5801 8.66536 10.6668C8.66536 10.7534 8.64536 10.8401 8.61203 10.9201C8.5787 11.0068 8.53203 11.0734 8.47203 11.1401C8.40536 11.2001 8.33203 11.2468 8.25203 11.2801C8.17203 11.3134 8.08536 11.3334 7.9987 11.3334Z"
            fill={color}
          />
        </svg>
      );

    case "back":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.00016 19.9201L15.5202 13.4001C16.2902 12.6301 16.2902 11.3701 15.5202 10.6001L9.00016 4.08008"
            stroke={color}
          />
        </svg>
      );
    case "walletFill":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M22.275 5.9252V11.6252H20.025V5.9252C20.025 5.5202 19.665 5.3252 19.425 5.3252C19.35 5.3252 19.275 5.3402 19.2 5.3702L7.305 9.8552C6.51 10.1552 6 10.9052 6 11.7602V12.7652C4.635 13.7852 3.75 15.4202 3.75 17.2652V11.7602C3.75 9.97519 4.845 8.3852 6.51 7.7552L18.42 3.2552C18.75 3.1352 19.095 3.0752 19.425 3.0752C20.925 3.0752 22.275 4.2902 22.275 5.9252Z"
            fill={color}
          />
          <path
            d="M32.249 21.75V23.25C32.249 23.655 31.934 23.985 31.514 24H29.324C28.529 24 27.809 23.415 27.749 22.635C27.704 22.17 27.884 21.735 28.184 21.435C28.454 21.15 28.829 21 29.234 21H31.499C31.934 21.015 32.249 21.345 32.249 21.75Z"
            fill={color}
          />
          <path
            d="M29.22 19.425H30.75C31.575 19.425 32.25 18.75 32.25 17.925V17.265C32.25 14.16 29.715 11.625 26.61 11.625H9.39C8.115 11.625 6.945 12.045 6 12.765C4.635 13.785 3.75 15.42 3.75 17.265V27.36C3.75 30.465 6.285 33 9.39 33H26.61C29.715 33 32.25 30.465 32.25 27.36V27.075C32.25 26.25 31.575 25.575 30.75 25.575H29.445C28.005 25.575 26.625 24.69 26.25 23.295C25.935 22.155 26.31 21.06 27.06 20.325C27.615 19.755 28.38 19.425 29.22 19.425ZM21 19.125H10.5C9.885 19.125 9.375 18.615 9.375 18C9.375 17.385 9.885 16.875 10.5 16.875H21C21.615 16.875 22.125 17.385 22.125 18C22.125 18.615 21.615 19.125 21 19.125Z"
            fill={color}
          />
        </svg>
      );
    case "walletStroke":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M27.06 20.325C26.43 20.94 26.07 21.825 26.16 22.77C26.295 24.39 27.78 25.575 29.4 25.575H32.25V27.36C32.25 30.465 29.715 33 26.61 33H9.39C6.285 33 3.75 30.465 3.75 27.36V17.265C3.75 14.16 6.285 11.625 9.39 11.625H26.61C29.715 11.625 32.25 14.16 32.25 17.265V19.425H29.22C28.38 19.425 27.615 19.755 27.06 20.325Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3.75 18.615V11.76C3.75 9.97503 4.845 8.38497 6.51 7.75497L18.42 3.25497C20.28 2.54997 22.275 3.93001 22.275 5.92501V11.625"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M33.8382 20.9552V24.0453C33.8382 24.8703 33.1782 25.5453 32.3382 25.5753H29.3982C27.7782 25.5753 26.2932 24.3903 26.1582 22.7703C26.0682 21.8253 26.4282 20.9403 27.0582 20.3253C27.6132 19.7553 28.3782 19.4253 29.2182 19.4253H32.3382C33.1782 19.4553 33.8382 20.1302 33.8382 20.9552Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 18H21"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "graphFill":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M32.5033 10.4251C31.5433 7.1701 28.8283 4.4551 25.5733 3.4951C23.0983 2.7751 21.3883 2.8351 20.2033 3.7201C18.7783 4.7851 18.6133 6.7051 18.6133 8.0701V11.8051C18.6133 15.4951 20.2933 17.3701 23.5933 17.3701H27.8983C29.2483 17.3701 31.1833 17.2051 32.2483 15.7801C33.1633 14.6101 33.2383 12.9001 32.5033 10.4251Z"
            fill={color}
          />
          <path
            d="M28.3651 20.0402C27.9751 19.5902 27.4051 19.3352 26.8201 19.3352H21.4501C18.8101 19.3352 16.6651 17.1902 16.6651 14.5502V9.18022C16.6651 8.59522 16.4101 8.02523 15.9601 7.63523C15.5251 7.24523 14.9251 7.06523 14.3551 7.14023C10.8301 7.59023 7.59009 9.52522 5.47509 12.4352C3.34509 15.3602 2.56509 18.9302 3.24009 22.5002C4.21509 27.6602 8.34009 31.7852 13.5151 32.7602C14.3401 32.9252 15.1651 33.0002 15.9901 33.0002C18.7051 33.0002 21.3301 32.1602 23.5651 30.5252C26.4751 28.4102 28.4101 25.1702 28.8601 21.6452C28.9351 21.0602 28.7551 20.4752 28.3651 20.0402Z"
            fill={color}
          />
        </svg>
      );
    case "graphStroke":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M27.48 17.9998C31.38 17.9998 33 16.4998 31.56 11.5798C30.585 8.26478 27.735 5.41478 24.42 4.43978C19.5 2.99978 18 4.61978 18 8.51978V12.8398C18 16.4998 19.5 17.9998 22.5 17.9998H27.48Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M29.9982 22.0501C28.6032 28.9951 21.9432 34.0351 14.3682 32.8051C8.68319 31.8901 4.10819 27.3151 3.17819 21.6301C1.96319 14.0851 6.97319 7.42514 13.8882 6.01514"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "projectStroke":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M25.5 15H28.5C31.5 15 33 13.5 33 10.5V7.5C33 4.5 31.5 3 28.5 3H25.5C22.5 3 21 4.5 21 7.5V10.5C21 13.5 22.5 15 25.5 15Z"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 33H10.5C13.5 33 15 31.5 15 28.5V25.5C15 22.5 13.5 21 10.5 21H7.5C4.5 21 3 22.5 3 25.5V28.5C3 31.5 4.5 33 7.5 33Z"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 15C12.3137 15 15 12.3137 15 9C15 5.68629 12.3137 3 9 3C5.68629 3 3 5.68629 3 9C3 12.3137 5.68629 15 9 15Z"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27 33C30.3137 33 33 30.3137 33 27C33 23.6863 30.3137 21 27 21C23.6863 21 21 23.6863 21 27C21 30.3137 23.6863 33 27 33Z"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "projectFill":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M25.5 15H28.5C31.5 15 33 13.5 33 10.5V7.5C33 4.5 31.5 3 28.5 3H25.5C22.5 3 21 4.5 21 7.5V10.5C21 13.5 22.5 15 25.5 15Z"
            fill={color}
            stroke={color}
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 33H10.5C13.5 33 15 31.5 15 28.5V25.5C15 22.5 13.5 21 10.5 21H7.5C4.5 21 3 22.5 3 25.5V28.5C3 31.5 4.5 33 7.5 33Z"
            fill={color}
            stroke={color}
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 15C12.3137 15 15 12.3137 15 9C15 5.68629 12.3137 3 9 3C5.68629 3 3 5.68629 3 9C3 12.3137 5.68629 15 9 15Z"
            fill={color}
            stroke={color}
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27 33C30.3137 33 33 30.3137 33 27C33 23.6863 30.3137 21 27 21C23.6863 21 21 23.6863 21 27C21 30.3137 23.6863 33 27 33Z"
            fill={color}
            stroke={color}
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "copying":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.4026 15.1666L4.6026 15.1666C1.99594 15.1666 0.835937 14.0066 0.835937 11.3999L0.835937 8.59992C0.835937 5.99325 1.99594 4.83325 4.6026 4.83325L7.4026 4.83325C10.0093 4.83325 11.1693 5.99325 11.1693 8.59992L11.1693 11.3999C11.1693 14.0066 10.0093 15.1666 7.4026 15.1666ZM4.6026 5.83325C2.53594 5.83325 1.83594 6.53325 1.83594 8.59992L1.83594 11.3999C1.83594 13.4666 2.53594 14.1666 4.6026 14.1666L7.4026 14.1666C9.46927 14.1666 10.1693 13.4666 10.1693 11.3999L10.1693 8.59992C10.1693 6.53325 9.46927 5.83325 7.4026 5.83325L4.6026 5.83325Z"
            fill={color}
          />
          <path
            d="M11.4026 11.1666L10.6693 11.1666C10.3959 11.1666 10.1693 10.9399 10.1693 10.6666L10.1693 8.59992C10.1693 6.53325 9.46927 5.83325 7.4026 5.83325L5.33594 5.83325C5.0626 5.83325 4.83594 5.60659 4.83594 5.33325L4.83594 4.59992C4.83594 1.99325 5.99594 0.833252 8.6026 0.833252L11.4026 0.833252C14.0093 0.833252 15.1693 1.99325 15.1693 4.59992L15.1693 7.39992C15.1693 10.0066 14.0093 11.1666 11.4026 11.1666ZM11.1693 10.1666L11.4026 10.1666C13.4693 10.1666 14.1693 9.46659 14.1693 7.39992L14.1693 4.59992C14.1693 2.53325 13.4693 1.83325 11.4026 1.83325L8.6026 1.83325C6.53594 1.83325 5.83594 2.53325 5.83594 4.59992L5.83594 4.83325L7.4026 4.83325C10.0093 4.83325 11.1693 5.99325 11.1693 8.59992L11.1693 10.1666Z"
            fill={color}
          />
        </svg>
      );
    case "homeTrend":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 17 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.51594 2.76836L2.9226 5.56836C2.3226 6.03503 1.83594 7.02836 1.83594 7.78169V12.7217C1.83594 14.2684 3.09594 15.535 4.6426 15.535H12.3626C13.9093 15.535 15.1693 14.2684 15.1693 12.7284V7.87503C15.1693 7.06836 14.6293 6.03503 13.9693 5.57503L9.84927 2.68836C8.91594 2.03503 7.41594 2.06836 6.51594 2.76836Z"
            stroke="black"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 8.54175L8.7 11.3417L7.63333 9.74175L5.5 11.8751"
            stroke="black"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.1641 8.54175H11.4974V9.87508"
            stroke="black"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "card-add":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M13.5 9.24951H2C1.59 9.24951 1.25 8.90951 1.25 8.49951C1.25 8.08951 1.59 7.74951 2 7.74951H13.5C13.91 7.74951 14.25 8.08951 14.25 8.49951C14.25 8.90951 13.91 9.24951 13.5 9.24951Z"
            fill={color}
          />
          <path
            d="M8 17.25H6C5.59 17.25 5.25 16.91 5.25 16.5C5.25 16.09 5.59 15.75 6 15.75H8C8.41 15.75 8.75 16.09 8.75 16.5C8.75 16.91 8.41 17.25 8 17.25Z"
            fill={color}
          />
          <path
            d="M14.5 17.25H10.5C10.09 17.25 9.75 16.91 9.75 16.5C9.75 16.09 10.09 15.75 10.5 15.75H14.5C14.91 15.75 15.25 16.09 15.25 16.5C15.25 16.91 14.91 17.25 14.5 17.25Z"
            fill={color}
          />
          <path
            d="M17.56 21.2505H6.44C2.46 21.2505 1.25 20.0505 1.25 16.1105V7.89049C1.25 3.95049 2.46 2.75049 6.44 2.75049H13.5C13.91 2.75049 14.25 3.09049 14.25 3.50049C14.25 3.91049 13.91 4.25049 13.5 4.25049H6.44C3.3 4.25049 2.75 4.79049 2.75 7.89049V16.1005C2.75 19.2005 3.3 19.7405 6.44 19.7405H17.55C20.69 19.7405 21.24 19.2005 21.24 16.1005V12.0205C21.24 11.6105 21.58 11.2705 21.99 11.2705C22.4 11.2705 22.74 11.6105 22.74 12.0205V16.1005C22.75 20.0505 21.54 21.2505 17.56 21.2505Z"
            fill={color}
          />
          <path
            d="M22 6.99951H16.5C16.09 6.99951 15.75 6.65951 15.75 6.24951C15.75 5.83951 16.09 5.49951 16.5 5.49951H22C22.41 5.49951 22.75 5.83951 22.75 6.24951C22.75 6.65951 22.41 6.99951 22 6.99951Z"
            fill={color}
          />
          <path
            d="M19.25 9.75049C18.84 9.75049 18.5 9.41049 18.5 9.00049V3.50049C18.5 3.09049 18.84 2.75049 19.25 2.75049C19.66 2.75049 20 3.09049 20 3.50049V9.00049C20 9.41049 19.66 9.75049 19.25 9.75049Z"
            fill={color}
          />
        </svg>
      );
    case "cornerTop":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 31"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M28 4H12C7.58172 4 4 7.58172 4 12V27"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "cornerDown":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 26H20C24.4183 26 28 22.4183 28 18V4"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "smallRec":
      return (
        <svg
          width="47"
          height="343"
          viewBox="0 0 47 343"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g opacity="0.1">
            <path
              d="M-101.937 171.008L45.125 86.0006L46.9995 256.015L-101.937 341.022L-101.937 171.008Z"
              fill="#2545C3"
            />
            <rect
              width="170.014"
              height="170.014"
              transform="matrix(0.866025 0.5 -0.866025 0.5 -101.758 0.995117)"
              fill="#2545C3"
              fillOpacity="0.72"
            />
          </g>
        </svg>
      );

    case "mediumRec":
      return (
        <svg
          width="104"
          height="393"
          viewBox="0 0 104 393"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g opacity="0.1">
            <path
              d="M-68.5156 195.933L100.968 97.9656L103.129 293.901L-68.5156 391.868L-68.5156 195.933Z"
              fill="#2545C3"
            />
            <rect
              width="195.935"
              height="195.935"
              transform="matrix(0.866025 0.5 -0.866025 0.5 -68.3125 0)"
              fill="#2545C3"
              fillOpacity="0.72"
            />
          </g>
        </svg>
      );

    case "largeRec":
      return (
        <svg
          width="120"
          height="688"
          viewBox="0 0 120 688"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g opacity="0.1">
            <rect
              width="343.011"
              height="343.011"
              transform="matrix(0.866025 0.5 -2.20305e-08 1 0 171.507)"
              fill="#2545C3"
            />
            <rect
              width="343.011"
              height="343.011"
              transform="matrix(0.866025 0.5 -0.866025 0.5 297.055 0)"
              fill="#2545C3"
              fillOpacity="0.72"
            />
          </g>
        </svg>
      );
    case "leftArrow":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 5 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.50063 9.33501C4.40563 9.33501 4.31063 9.30001 4.23563 9.22501L0.975625 5.96501C0.445625 5.43501 0.445625 4.56501 0.975625 4.03501L4.23563 0.77501C4.38063 0.63001 4.62063 0.63001 4.76562 0.77501C4.91062 0.92001 4.91062 1.16001 4.76562 1.30501L1.50563 4.56501C1.26563 4.80501 1.26563 5.19501 1.50563 5.43501L4.76562 8.69501C4.91062 8.84001 4.91062 9.08001 4.76562 9.22501C4.69062 9.29501 4.59563 9.33501 4.50063 9.33501Z"
            fill={color}
          />
        </svg>
      );
    case "downArrow":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16.9181 0.949951L10.3981 7.46995C9.62812 8.23995 8.36813 8.23995 7.59813 7.46995L1.07812 0.949951"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "dashedBorder":
      return (
        <svg
          width={size}
          height="4"
          viewBox="0 0 292 4"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M292 2L-7.62939e-06 2"
            stroke="#FFA700"
            strokeWidth="2"
            strokeMiterlimit="3.74728"
            strokeDasharray="22 22"
          />
        </svg>
      );
    case "dashedSpace":
      return (
        <svg
          width="67"
          height="4"
          viewBox="0 0 67 4"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M66.6641 2L0.664061 2"
            stroke="#FFA700"
            strokeWidth="2"
            strokeMiterlimit="3.74728"
            strokeDasharray="22 22"
          />
        </svg>
      );
    case "documentText":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 22.75H8C4.35 22.75 2.25 20.65 2.25 17V7C2.25 3.35 4.35 1.25 8 1.25H16C19.65 1.25 21.75 3.35 21.75 7V17C21.75 20.65 19.65 22.75 16 22.75ZM8 2.75C5.14 2.75 3.75 4.14 3.75 7V17C3.75 19.86 5.14 21.25 8 21.25H16C18.86 21.25 20.25 19.86 20.25 17V7C20.25 4.14 18.86 2.75 16 2.75H8Z"
            fill={color}
          />
          <path
            d="M18.5 9.25H16.5C14.98 9.25 13.75 8.02 13.75 6.5V4.5C13.75 4.09 14.09 3.75 14.5 3.75C14.91 3.75 15.25 4.09 15.25 4.5V6.5C15.25 7.19 15.81 7.75 16.5 7.75H18.5C18.91 7.75 19.25 8.09 19.25 8.5C19.25 8.91 18.91 9.25 18.5 9.25Z"
            fill={color}
          />
          <path
            d="M12 13.75H8C7.59 13.75 7.25 13.41 7.25 13C7.25 12.59 7.59 12.25 8 12.25H12C12.41 12.25 12.75 12.59 12.75 13C12.75 13.41 12.41 13.75 12 13.75Z"
            fill={color}
          />
          <path
            d="M16 17.75H8C7.59 17.75 7.25 17.41 7.25 17C7.25 16.59 7.59 16.25 8 16.25H16C16.41 16.25 16.75 16.59 16.75 17C16.75 17.41 16.41 17.75 16 17.75Z"
            fill={color}
          />
        </svg>
      );
    case "note":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21.6602 10.44L20.6802 14.62C19.8402 18.23 18.1802 19.69 15.0602 19.39C14.5602 19.35 14.0202 19.26 13.4402 19.12L11.7602 18.72C7.59018 17.73 6.30018 15.67 7.28018 11.49L8.26018 7.30001C8.46018 6.45001 8.70018 5.71001 9.00018 5.10001C10.1702 2.68001 12.1602 2.03001 15.5002 2.82001L17.1702 3.21001C21.3602 4.19001 22.6402 6.26001 21.6602 10.44Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.0584 19.3901C14.4384 19.8101 13.6584 20.1601 12.7084 20.4701L11.1284 20.9901C7.15839 22.2701 5.06839 21.2001 3.77839 17.2301L2.49839 13.2801C1.21839 9.3101 2.27839 7.2101 6.24839 5.9301L7.82839 5.4101C8.23839 5.2801 8.62839 5.1701 8.99839 5.1001C8.69839 5.7101 8.45839 6.4501 8.25839 7.3001L7.27839 11.4901C6.29839 15.6701 7.58839 17.7301 11.7584 18.7201L13.4384 19.1201C14.0184 19.2601 14.5584 19.3501 15.0584 19.3901Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.6406 8.52979L17.4906 9.75979"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.6562 12.3999L14.5563 13.1399"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "scan":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 9.75C1.59 9.75 1.25 9.41 1.25 9V6.5C1.25 3.6 3.61 1.25 6.5 1.25H9C9.41 1.25 9.75 1.59 9.75 2C9.75 2.41 9.41 2.75 9 2.75H6.5C4.43 2.75 2.75 4.43 2.75 6.5V9C2.75 9.41 2.41 9.75 2 9.75Z"
            fill={color}
          />
          <path
            d="M22 9.75C21.59 9.75 21.25 9.41 21.25 9V6.5C21.25 4.43 19.57 2.75 17.5 2.75H15C14.59 2.75 14.25 2.41 14.25 2C14.25 1.59 14.59 1.25 15 1.25H17.5C20.39 1.25 22.75 3.6 22.75 6.5V9C22.75 9.41 22.41 9.75 22 9.75Z"
            fill={color}
          />
          <path
            d="M17.5 22.75H16C15.59 22.75 15.25 22.41 15.25 22C15.25 21.59 15.59 21.25 16 21.25H17.5C19.57 21.25 21.25 19.57 21.25 17.5V16C21.25 15.59 21.59 15.25 22 15.25C22.41 15.25 22.75 15.59 22.75 16V17.5C22.75 20.4 20.39 22.75 17.5 22.75Z"
            fill={color}
          />
          <path
            d="M9 22.75H6.5C3.61 22.75 1.25 20.4 1.25 17.5V15C1.25 14.59 1.59 14.25 2 14.25C2.41 14.25 2.75 14.59 2.75 15V17.5C2.75 19.57 4.43 21.25 6.5 21.25H9C9.41 21.25 9.75 21.59 9.75 22C9.75 22.41 9.41 22.75 9 22.75Z"
            fill={color}
          />
          <path
            d="M14 18.25H10C7.58 18.25 6.25 16.92 6.25 14.5V9.5C6.25 7.08 7.58 5.75 10 5.75H14C16.42 5.75 17.75 7.08 17.75 9.5V14.5C17.75 16.92 16.42 18.25 14 18.25ZM10 7.25C8.42 7.25 7.75 7.92 7.75 9.5V14.5C7.75 16.08 8.42 16.75 10 16.75H14C15.58 16.75 16.25 16.08 16.25 14.5V9.5C16.25 7.92 15.58 7.25 14 7.25H10Z"
            fill={color}
          />
          <path
            d="M19 12.75H5C4.59 12.75 4.25 12.41 4.25 12C4.25 11.59 4.59 11.25 5 11.25H19C19.41 11.25 19.75 11.59 19.75 12C19.75 12.41 19.41 12.75 19 12.75Z"
            fill={color}
          />
        </svg>
      );
    case "userEdit":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19.211 15.74L15.671 19.2801C15.531 19.4201 15.401 19.68 15.371 19.87L15.181 21.22C15.111 21.71 15.451 22.05 15.941 21.98L17.291 21.79C17.481 21.76 17.751 21.63 17.881 21.49L21.421 17.95C22.031 17.34 22.321 16.63 21.421 15.73C20.531 14.84 19.821 15.13 19.211 15.74Z"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.7031 16.25C19.0031 17.33 19.8431 18.17 20.9231 18.47"
            stroke={color}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3.40625 22C3.40625 18.13 7.25628 15 11.9963 15C13.0363 15 14.0362 15.15 14.9662 15.43"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "logOut":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8.89844 7.55999C9.20844 3.95999 11.0584 2.48999 15.1084 2.48999H15.2384C19.7084 2.48999 21.4984 4.27999 21.4984 8.74999V15.27C21.4984 19.74 19.7084 21.53 15.2384 21.53H15.1084C11.0884 21.53 9.23844 20.08 8.90844 16.54"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.9972 12H3.61719"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.85 8.65002L2.5 12L5.85 15.35"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Key":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.17916 22.75C6.07916 22.75 5.96916 22.74 5.87916 22.73L3.70916 22.43C2.66916 22.29 1.72916 21.36 1.56916 20.3L1.26916 18.11C1.16916 17.41 1.46916 16.5 1.96916 15.99L6.35916 11.6C5.64916 8.76005 6.46916 5.76005 8.55916 3.69005C11.7992 0.460045 17.0692 0.450045 20.3192 3.69005C21.8892 5.26005 22.7492 7.35005 22.7492 9.57005C22.7492 11.79 21.8892 13.88 20.3192 15.45C18.2192 17.53 15.2292 18.35 12.4092 17.63L8.00916 22.02C7.58916 22.46 6.83916 22.75 6.17916 22.75ZM14.4292 2.76005C12.6792 2.76005 10.9392 3.42005 9.60916 4.75005C7.80916 6.54005 7.15916 9.16005 7.90916 11.6C7.98916 11.87 7.91916 12.15 7.71916 12.35L3.01916 17.05C2.84916 17.22 2.70916 17.66 2.73916 17.89L3.03916 20.08C3.09916 20.46 3.50916 20.89 3.88916 20.94L6.06916 21.24C6.30916 21.28 6.74916 21.14 6.91916 20.97L11.6392 16.26C11.8392 16.06 12.1292 16 12.3892 16.08C14.7992 16.84 17.4292 16.19 19.2292 14.39C20.5092 13.11 21.2192 11.39 21.2192 9.57005C21.2192 7.74005 20.5092 6.03005 19.2292 4.75005C17.9292 3.43005 16.1792 2.76005 14.4292 2.76005Z"
            fill={color}
          />
          <path
            d="M9.18812 20.5401C8.99812 20.5401 8.80812 20.4701 8.65812 20.3201L6.35813 18.0201C6.06813 17.7301 6.06813 17.2501 6.35813 16.9601C6.64812 16.6701 7.12812 16.6701 7.41812 16.9601L9.71813 19.2601C10.0081 19.5501 10.0081 20.0301 9.71813 20.3201C9.56813 20.4701 9.37812 20.5401 9.18812 20.5401Z"
            fill={color}
          />
          <path
            d="M14.5 11.75C13.26 11.75 12.25 10.74 12.25 9.5C12.25 8.26 13.26 7.25 14.5 7.25C15.74 7.25 16.75 8.26 16.75 9.5C16.75 10.74 15.74 11.75 14.5 11.75ZM14.5 8.75C14.09 8.75 13.75 9.09 13.75 9.5C13.75 9.91 14.09 10.25 14.5 10.25C14.91 10.25 15.25 9.91 15.25 9.5C15.25 9.09 14.91 8.75 14.5 8.75Z"
            fill={color}
          />
        </svg>
      );
    case "wallet":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.6609 2.51814L12.6309 2.58814L9.73094 9.31814H6.88094C6.20094 9.31814 5.55094 9.45814 4.96094 9.70814L6.71094 5.52814L6.75094 5.42814L6.82094 5.26814C6.84094 5.20814 6.86094 5.14814 6.89094 5.09814C8.20094 2.06814 9.68094 1.37814 12.6609 2.51814Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.0466 9.51819C17.5966 9.37819 17.1166 9.31819 16.6366 9.31819H9.72656L12.6266 2.58819L12.6566 2.51819C12.8066 2.56819 12.9466 2.63819 13.0966 2.69819L15.3066 3.62819C16.5366 4.13819 17.3966 4.66819 17.9166 5.30819C18.0166 5.42819 18.0966 5.53819 18.1666 5.66819C18.2566 5.80819 18.3266 5.94819 18.3666 6.09819C18.4066 6.18819 18.4366 6.27819 18.4566 6.35819C18.7266 7.19819 18.5666 8.22819 18.0466 9.51819Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21.5256 14.1984V16.1484C21.5256 16.3484 21.5156 16.5484 21.5056 16.7484C21.3156 20.2384 19.3656 21.9984 15.6656 21.9984H7.86563C7.62563 21.9984 7.38562 21.9784 7.15562 21.9484C3.97562 21.7384 2.27562 20.0384 2.06562 16.8584C2.03562 16.6284 2.01562 16.3884 2.01562 16.1484V14.1984C2.01562 12.1884 3.23563 10.4584 4.97563 9.70836C5.57563 9.45836 6.21563 9.31836 6.89563 9.31836H16.6556C17.1456 9.31836 17.6256 9.38836 18.0656 9.51836C20.0556 10.1284 21.5256 11.9884 21.5256 14.1984Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.71 5.52808L4.96 9.70808C3.22 10.4581 2 12.1881 2 14.1981V11.2681C2 8.42808 4.02 6.05808 6.71 5.52808Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21.5225 11.2677V14.1977C21.5225 11.9977 20.0625 10.1277 18.0625 9.52766C18.5825 8.22766 18.7325 7.20766 18.4825 6.35766C18.4625 6.26766 18.4325 6.17766 18.3925 6.09766C20.2525 7.05766 21.5225 9.02766 21.5225 11.2677Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 18L14 14"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.6656 17.6666H13.6716"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.3297 14.3333H10.3357"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tickCircle":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75ZM12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 6.9 17.1 2.75 12 2.75Z"
            fill={color}
          />
          <path
            d="M10.5775 15.5801C10.3775 15.5801 10.1875 15.5001 10.0475 15.3601L7.2175 12.5301C6.9275 12.2401 6.9275 11.7601 7.2175 11.4701C7.5075 11.1801 7.9875 11.1801 8.2775 11.4701L10.5775 13.7701L15.7175 8.6301C16.0075 8.3401 16.4875 8.3401 16.7775 8.6301C17.0675 8.9201 17.0675 9.4001 16.7775 9.6901L11.1075 15.3601C10.9675 15.5001 10.7775 15.5801 10.5775 15.5801Z"
            fill={color}
          />
        </svg>
      );
    case "House":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.6693 15.1667H1.33594C1.0626 15.1667 0.835938 14.9401 0.835938 14.6667C0.835938 14.3934 1.0626 14.1667 1.33594 14.1667H14.6693C14.9426 14.1667 15.1693 14.3934 15.1693 14.6667C15.1693 14.9401 14.9426 15.1667 14.6693 15.1667Z"
            fill={color}
          />
          <path
            d="M2.46875 14.6666H1.46875L1.50209 6.64656C1.50209 6.07989 1.76208 5.55324 2.20875 5.20657L6.87542 1.57323C7.53542 1.0599 8.46209 1.0599 9.12875 1.57323L13.7954 5.1999C14.2354 5.54657 14.5021 6.08656 14.5021 6.64656V14.6666H13.5021V6.65323C13.5021 6.3999 13.3821 6.15324 13.1821 5.99324L8.51542 2.36657C8.21542 2.13323 7.79542 2.13323 7.48875 2.36657L2.82209 5.99991C2.62209 6.15324 2.50209 6.3999 2.50209 6.65323L2.46875 14.6666Z"
            fill={color}
          />
          <path
            d="M11.3307 15.1666H4.66406C4.39073 15.1666 4.16406 14.9399 4.16406 14.6666V8.33325C4.16406 7.50659 4.8374 6.83325 5.66406 6.83325H10.3307C11.1574 6.83325 11.8307 7.50659 11.8307 8.33325V14.6666C11.8307 14.9399 11.6041 15.1666 11.3307 15.1666ZM5.16406 14.1666H10.8307V8.33325C10.8307 8.05992 10.6041 7.83325 10.3307 7.83325H5.66406C5.39073 7.83325 5.16406 8.05992 5.16406 8.33325V14.1666Z"
            fill={color}
          />
          <path
            d="M6.66406 12.3333C6.39073 12.3333 6.16406 12.1066 6.16406 11.8333V10.8333C6.16406 10.5599 6.39073 10.3333 6.66406 10.3333C6.9374 10.3333 7.16406 10.5599 7.16406 10.8333V11.8333C7.16406 12.1066 6.9374 12.3333 6.66406 12.3333Z"
            fill={color}
          />
          <path
            d="M9 5.5H7C6.72667 5.5 6.5 5.27333 6.5 5C6.5 4.72667 6.72667 4.5 7 4.5H9C9.27333 4.5 9.5 4.72667 9.5 5C9.5 5.27333 9.27333 5.5 9 5.5Z"
            fill={color}
          />
        </svg>
      );

    case "dashedLine":
      return (
        <svg
          width="1272"
          height="1"
          viewBox="0 0 1272 1"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            opacity="0.2"
            y1="0.75"
            x2="1272"
            y2="0.75"
            stroke="black"
            strokeWidth="0.5"
            strokeDasharray="18 18"
          />
        </svg>
      );

    case "sms":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19.8359 24.7916H8.16927C3.91094 24.7916 1.46094 22.3416 1.46094 18.0833V9.91659C1.46094 5.65825 3.91094 3.20825 8.16927 3.20825H19.8359C24.0943 3.20825 26.5443 5.65825 26.5443 9.91659V18.0833C26.5443 22.3416 24.0943 24.7916 19.8359 24.7916ZM8.16927 4.95825C4.8326 4.95825 3.21094 6.57992 3.21094 9.91659V18.0833C3.21094 21.4199 4.8326 23.0416 8.16927 23.0416H19.8359C23.1726 23.0416 24.7943 21.4199 24.7943 18.0833V9.91659C24.7943 6.57992 23.1726 4.95825 19.8359 4.95825H8.16927Z"
            fill={color}
          />
          <path
            d="M14.0006 15.015C13.0206 15.015 12.0289 14.7116 11.2706 14.0933L7.61889 11.1766C7.24555 10.8733 7.17556 10.325 7.47889 9.95163C7.78223 9.5783 8.33056 9.5083 8.7039 9.81164L12.3556 12.7283C13.2422 13.44 14.7472 13.44 15.6339 12.7283L19.2856 9.81164C19.6589 9.5083 20.2189 9.56663 20.5106 9.95163C20.8139 10.325 20.7556 10.885 20.3706 11.1766L16.7189 14.0933C15.9722 14.7116 14.9806 15.015 14.0006 15.015Z"
            fill={color}
          />
        </svg>
      );
    case "discount":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_4336_31640)">
            <path
              d="M17.1585 6.84369C16.7686 6.4536 16.5403 5.93069 16.5192 5.37951C16.4982 4.82834 16.686 4.28955 17.0451 3.87088C17.0748 3.83606 17.0902 3.7913 17.0883 3.74557C17.0864 3.69985 17.0673 3.65653 17.0348 3.62431L14.9662 1.55338C14.932 1.5192 14.8856 1.5 14.8373 1.5C14.7889 1.5 14.7426 1.5192 14.7084 1.55338L11.4112 4.85056C11.2895 4.97219 11.1979 5.12048 11.1435 5.28369C11.0894 5.44727 10.9978 5.59599 10.8762 5.71804C10.7546 5.84009 10.6062 5.93211 10.4428 5.98681C10.2794 6.04123 10.131 6.13286 10.0092 6.25447L1.55338 14.7084C1.5192 14.7426 1.5 14.7889 1.5 14.8373C1.5 14.8856 1.5192 14.932 1.55338 14.9662L3.62197 17.0348C3.65419 17.0673 3.6975 17.0864 3.74323 17.0883C3.78895 17.0902 3.83371 17.0748 3.86853 17.0451C4.28711 16.6856 4.82603 16.4975 5.37739 16.5184C5.92875 16.5393 6.45187 16.7677 6.84203 17.1579C7.23218 17.548 7.46057 18.0711 7.48148 18.6225C7.50239 19.1739 7.31427 19.7128 6.95478 20.1313C6.92508 20.1662 6.90964 20.2109 6.91155 20.2567C6.91347 20.3024 6.93259 20.3457 6.9651 20.3779L9.03369 22.4465C9.06788 22.4807 9.11425 22.4999 9.1626 22.4999C9.21094 22.4999 9.25731 22.4807 9.2915 22.4465L17.7478 13.9907C17.8694 13.8689 17.961 13.7204 18.0154 13.5571C18.0696 13.3935 18.1611 13.2448 18.2827 13.1228C18.4044 13.0007 18.5528 12.9087 18.7162 12.854C18.8794 12.7996 19.0277 12.708 19.1493 12.5863L22.4465 9.28916C22.4807 9.25496 22.4999 9.2086 22.4999 9.16025C22.4999 9.11191 22.4807 9.06554 22.4465 9.03135L20.3779 6.96275C20.3457 6.93025 20.3024 6.91112 20.2567 6.90921C20.2109 6.9073 20.1662 6.92274 20.1313 6.95244C19.7133 7.31215 19.1748 7.50078 18.6236 7.48061C18.0725 7.46045 17.5492 7.23298 17.1585 6.84369Z"
              stroke={color}
              strokeWidth="1.5"
              strokeMiterlimit="10"
            />
            <path
              d="M11.7427 6.58323L10.9688 5.80933M13.8061 8.64667L13.29 8.13105M15.8695 10.7106L15.3539 10.1945M18.1913 13.0318L17.4173 12.2579"
              stroke={color}
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_4336_31640">
              <rect width="24" height="24" fill="white" />
            </clipPath>
          </defs>
        </svg>
      );
    case "receipt":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 22.75C11.22 22.75 10.46 22.35 9.94 21.65L8.93 20.3C8.72 20.02 8.44 19.86 8.14 19.84C7.84 19.83 7.54 19.96 7.3 20.21L6.73 19.7L7.28 20.21C5.84 21.75 4.73 21.63 4.2 21.42C3.66 21.21 2.75 20.52 2.75 18.3V7.04C2.75 2.6 4.03 1.25 8.22 1.25H15.78C19.97 1.25 21.25 2.6 21.25 7.04V18.3C21.25 20.51 20.34 21.2 19.8 21.42C19.27 21.63 18.17 21.75 16.72 20.21C16.48 19.95 16.18 19.81 15.87 19.84C15.57 19.86 15.28 20.02 15.07 20.3L14.06 21.65C13.54 22.35 12.78 22.75 12 22.75ZM8.08 18.33C8.12 18.33 8.17 18.33 8.21 18.33C8.95 18.37 9.65 18.76 10.12 19.39L11.13 20.74C11.62 21.39 12.37 21.39 12.86 20.74L13.87 19.39C14.35 18.76 15.04 18.37 15.79 18.33C16.53 18.29 17.27 18.6 17.81 19.18C18.57 19.99 19.06 20.09 19.24 20.02C19.48 19.92 19.74 19.34 19.74 18.3V7.04C19.74 3.43 19.11 2.75 15.77 2.75H8.22C4.88 2.75 4.25 3.43 4.25 7.04V18.3C4.25 19.35 4.51 19.93 4.75 20.02C4.92 20.09 5.42 19.99 6.18 19.18C6.72 18.63 7.39 18.33 8.08 18.33Z"
            fill={color}
          />
          <path
            d="M16.2266 11.75H10.7266C10.3166 11.75 9.97656 11.41 9.97656 11C9.97656 10.59 10.3166 10.25 10.7266 10.25H16.2266C16.6366 10.25 16.9766 10.59 16.9766 11C16.9766 11.41 16.6366 11.75 16.2266 11.75Z"
            fill={color}
          />
          <path
            d="M16.2266 7.75H10.7266C10.3166 7.75 9.97656 7.41 9.97656 7C9.97656 6.59 10.3166 6.25 10.7266 6.25H16.2266C16.6366 6.25 16.9766 6.59 16.9766 7C16.9766 7.41 16.6366 7.75 16.2266 7.75Z"
            fill={color}
          />
          <path
            d="M7.78125 8C7.23125 8 6.78125 7.55 6.78125 7C6.78125 6.45 7.23125 6 7.78125 6C8.33125 6 8.78125 6.45 8.78125 7C8.78125 7.55 8.33125 8 7.78125 8Z"
            fill={color}
          />
          <path
            d="M7.78125 12C7.23125 12 6.78125 11.55 6.78125 11C6.78125 10.45 7.23125 10 7.78125 10C8.33125 10 8.78125 10.45 8.78125 11C8.78125 11.55 8.33125 12 7.78125 12Z"
            fill={color}
          />
        </svg>
      );
    case "linkdin":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 25"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M24 2.37313V22.8437C24 23.3118 23.8141 23.7606 23.4831 24.0916C23.1522 24.4225 22.7033 24.6084 22.2353 24.6084H1.76471C1.29668 24.6084 0.847817 24.4225 0.51687 24.0916C0.185924 23.7606 0 23.3118 0 22.8437L0 2.37313C0 1.90511 0.185924 1.45625 0.51687 1.1253C0.847817 0.794353 1.29668 0.608429 1.76471 0.608429L22.2353 0.608429C22.7033 0.608429 23.1522 0.794353 23.4831 1.1253C23.8141 1.45625 24 1.90511 24 2.37313ZM7.05882 9.7849H3.52941V21.079H7.05882V9.7849ZM7.37647 5.90255C7.37833 5.63558 7.32759 5.37085 7.22714 5.12349C7.12669 4.87613 6.9785 4.65098 6.79103 4.46089C6.60357 4.2708 6.38049 4.1195 6.13455 4.01563C5.88861 3.91175 5.62462 3.85734 5.35765 3.85549H5.29412C4.7512 3.85549 4.23053 4.07116 3.84663 4.45506C3.46273 4.83896 3.24706 5.35963 3.24706 5.90255C3.24706 6.44546 3.46273 6.96614 3.84663 7.35004C4.23053 7.73393 4.7512 7.94961 5.29412 7.94961C5.56111 7.95617 5.82678 7.91007 6.07594 7.81393C6.32511 7.71779 6.55289 7.57349 6.74627 7.38929C6.93965 7.20509 7.09484 6.98459 7.20297 6.74039C7.3111 6.49618 7.37006 6.23307 7.37647 5.96608V5.90255ZM20.4706 14.2178C20.4706 10.8225 18.3106 9.50255 16.1647 9.50255C15.4621 9.46737 14.7626 9.61701 14.1358 9.93657C13.5091 10.2561 12.9771 10.7344 12.5929 11.3237H12.4941V9.7849H9.17647V21.079H12.7059V15.072C12.6549 14.4567 12.8487 13.8462 13.2452 13.3731C13.6417 12.8999 14.2089 12.6023 14.8235 12.5449H14.9576C16.08 12.5449 16.9129 13.2508 16.9129 15.0296V21.079H20.4424L20.4706 14.2178Z"
            fill="#2545C3"
          />
        </svg>
      );
    case "organization":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21 11.7501H3C2.04 11.7501 1.25 10.9601 1.25 10.0001V6.68013C1.25 6.00013 1.71998 5.31013 2.34998 5.06013L11.35 1.46016C11.73 1.31016 12.27 1.31016 12.65 1.46016L21.65 5.06013C22.28 5.31013 22.75 6.01013 22.75 6.68013V10.0001C22.75 10.9601 21.96 11.7501 21 11.7501ZM12 2.84016C11.96 2.84016 11.92 2.84011 11.9 2.85011L2.90997 6.45015C2.84997 6.48015 2.75 6.61013 2.75 6.68013V10.0001C2.75 10.1401 2.86 10.2501 3 10.2501H21C21.14 10.2501 21.25 10.1401 21.25 10.0001V6.68013C21.25 6.61013 21.16 6.48015 21.09 6.45015L12.09 2.85011C12.07 2.84011 12.04 2.84016 12 2.84016Z"
            fill={color}
          />
          <path
            d="M22 22.75H2C1.59 22.75 1.25 22.41 1.25 22V19C1.25 18.04 2.04 17.25 3 17.25H21C21.96 17.25 22.75 18.04 22.75 19V22C22.75 22.41 22.41 22.75 22 22.75ZM2.75 21.25H21.25V19C21.25 18.86 21.14 18.75 21 18.75H3C2.86 18.75 2.75 18.86 2.75 19V21.25Z"
            fill={color}
          />
          <path
            d="M4 18.75C3.59 18.75 3.25 18.41 3.25 18V11C3.25 10.59 3.59 10.25 4 10.25C4.41 10.25 4.75 10.59 4.75 11V18C4.75 18.41 4.41 18.75 4 18.75Z"
            fill={color}
          />
          <path
            d="M8 18.75C7.59 18.75 7.25 18.41 7.25 18V11C7.25 10.59 7.59 10.25 8 10.25C8.41 10.25 8.75 10.59 8.75 11V18C8.75 18.41 8.41 18.75 8 18.75Z"
            fill={color}
          />
          <path
            d="M12 18.75C11.59 18.75 11.25 18.41 11.25 18V11C11.25 10.59 11.59 10.25 12 10.25C12.41 10.25 12.75 10.59 12.75 11V18C12.75 18.41 12.41 18.75 12 18.75Z"
            fill={color}
          />
          <path
            d="M16 18.75C15.59 18.75 15.25 18.41 15.25 18V11C15.25 10.59 15.59 10.25 16 10.25C16.41 10.25 16.75 10.59 16.75 11V18C16.75 18.41 16.41 18.75 16 18.75Z"
            fill={color}
          />
          <path
            d="M20 18.75C19.59 18.75 19.25 18.41 19.25 18V11C19.25 10.59 19.59 10.25 20 10.25C20.41 10.25 20.75 10.59 20.75 11V18C20.75 18.41 20.41 18.75 20 18.75Z"
            fill={color}
          />
          <path
            d="M23 22.75H1C0.59 22.75 0.25 22.41 0.25 22C0.25 21.59 0.59 21.25 1 21.25H23C23.41 21.25 23.75 21.59 23.75 22C23.75 22.41 23.41 22.75 23 22.75Z"
            fill={color}
          />
          <path
            d="M12 9.25C10.76 9.25 9.75 8.24 9.75 7C9.75 5.76 10.76 4.75 12 4.75C13.24 4.75 14.25 5.76 14.25 7C14.25 8.24 13.24 9.25 12 9.25ZM12 6.25C11.59 6.25 11.25 6.59 11.25 7C11.25 7.41 11.59 7.75 12 7.75C12.41 7.75 12.75 7.41 12.75 7C12.75 6.59 12.41 6.25 12 6.25Z"
            fill={color}
          />
        </svg>
      );
    case "drawer":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 25 19"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M23.75 16.9912L1.59857 16.9912"
            stroke={color}
            strokeWidth="2.44003"
            strokeLinecap="round"
          />
          <path
            d="M23.75 9.18262L1.59857 9.18262"
            stroke={color}
            strokeWidth="2.44003"
            strokeLinecap="round"
          />
          <path
            d="M23.75 1.375L1.59857 1.375"
            stroke={color}
            strokeWidth="2.44003"
            strokeLinecap="round"
          />
        </svg>
      );
    case "homePage":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 15 14"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M13.6353 4.41684L9.26867 0.923502C8.41534 0.243502 7.08201 0.236835 6.23534 0.916835L1.86867 4.41684C1.24201 4.91684 0.862007 5.91683 0.99534 6.7035L1.83534 11.7302C2.02867 12.8568 3.07534 13.7435 4.21534 13.7435H11.282C12.4087 13.7435 13.4753 12.8368 13.6687 11.7235L14.5087 6.69683C14.6287 5.91683 14.2487 4.91684 13.6353 4.41684ZM8.24867 11.0768C8.24867 11.3502 8.02201 11.5768 7.74867 11.5768C7.47534 11.5768 7.24867 11.3502 7.24867 11.0768V9.07683C7.24867 8.8035 7.47534 8.57683 7.74867 8.57683C8.02201 8.57683 8.24867 8.8035 8.24867 9.07683V11.0768Z"
            fill={color}
          />
        </svg>
      );
    case "messageText":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 17 17"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.0859 1.98438H5.41927C3.57927 1.98438 2.08594 3.47104 2.08594 5.30438V9.29104V9.95771C2.08594 11.791 3.57927 13.2777 5.41927 13.2777H6.41927C6.59927 13.2777 6.83927 13.3977 6.9526 13.5444L7.9526 14.871C8.3926 15.4577 9.1126 15.4577 9.5526 14.871L10.5526 13.5444C10.6793 13.3777 10.8793 13.2777 11.0859 13.2777H12.0859C13.9259 13.2777 15.4193 11.791 15.4193 9.95771V5.30438C15.4193 3.47104 13.9259 1.98438 12.0859 1.98438ZM9.41927 9.81771H5.41927C5.14594 9.81771 4.91927 9.59104 4.91927 9.31771C4.91927 9.04438 5.14594 8.81771 5.41927 8.81771H9.41927C9.6926 8.81771 9.91927 9.04438 9.91927 9.31771C9.91927 9.59104 9.6926 9.81771 9.41927 9.81771ZM12.0859 6.48438H5.41927C5.14594 6.48438 4.91927 6.25771 4.91927 5.98438C4.91927 5.71104 5.14594 5.48438 5.41927 5.48438H12.0859C12.3593 5.48438 12.5859 5.71104 12.5859 5.98438C12.5859 6.25771 12.3593 6.48438 12.0859 6.48438Z"
            fill={color}
          />
        </svg>
      );
    case "rules":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 15 15"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.2959 0.881836H4.70927C2.2826 0.881836 0.835938 2.3285 0.835938 4.75517V10.3418C0.835938 12.7685 2.2826 14.2152 4.70927 14.2152H10.2959C12.7226 14.2152 14.1693 12.7685 14.1693 10.3418V4.75517C14.1693 2.3285 12.7226 0.881836 10.2959 0.881836ZM6.14927 9.48184L4.64927 10.9818C4.54927 11.0818 4.4226 11.1285 4.29594 11.1285C4.16927 11.1285 4.03594 11.0818 3.9426 10.9818L3.4426 10.4818C3.2426 10.2885 3.2426 9.9685 3.4426 9.77517C3.63594 9.58184 3.94927 9.58184 4.14927 9.77517L4.29594 9.92184L5.4426 8.77517C5.63594 8.58184 5.94927 8.58184 6.14927 8.77517C6.3426 8.9685 6.3426 9.2885 6.14927 9.48184ZM6.14927 4.81517L4.64927 6.31517C4.54927 6.41517 4.4226 6.46184 4.29594 6.46184C4.16927 6.46184 4.03594 6.41517 3.9426 6.31517L3.4426 5.81517C3.2426 5.62184 3.2426 5.30184 3.4426 5.1085C3.63594 4.91517 3.94927 4.91517 4.14927 5.1085L4.29594 5.25517L5.4426 4.1085C5.63594 3.91517 5.94927 3.91517 6.14927 4.1085C6.3426 4.30184 6.3426 4.62184 6.14927 4.81517ZM11.2093 10.6285H7.70927C7.43594 10.6285 7.20927 10.4018 7.20927 10.1285C7.20927 9.85517 7.43594 9.6285 7.70927 9.6285H11.2093C11.4893 9.6285 11.7093 9.85517 11.7093 10.1285C11.7093 10.4018 11.4893 10.6285 11.2093 10.6285ZM11.2093 5.96184H7.70927C7.43594 5.96184 7.20927 5.73517 7.20927 5.46184C7.20927 5.1885 7.43594 4.96184 7.70927 4.96184H11.2093C11.4893 4.96184 11.7093 5.1885 11.7093 5.46184C11.7093 5.73517 11.4893 5.96184 11.2093 5.96184Z"
            fill={color}
          />
        </svg>
      );
    case "faq":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 15 14"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.8359 0.668945H4.16927C2.32927 0.668945 0.835938 2.15561 0.835938 3.98895V7.97561V8.64228C0.835938 10.4756 2.32927 11.9623 4.16927 11.9623H5.16927C5.34927 11.9623 5.58927 12.0823 5.7026 12.2289L6.7026 13.5556C7.1426 14.1423 7.8626 14.1423 8.3026 13.5556L9.3026 12.2289C9.42927 12.0623 9.62927 11.9623 9.83594 11.9623H10.8359C12.6759 11.9623 14.1693 10.4756 14.1693 8.64228V3.98895C14.1693 2.15561 12.6759 0.668945 10.8359 0.668945ZM9.9426 9.02228C9.8426 9.12228 9.71594 9.16895 9.58927 9.16895C9.4626 9.16895 9.33594 9.12228 9.23594 9.02228L8.7426 8.52895C8.35594 8.78228 7.88927 8.93561 7.38927 8.93561C6.02927 8.93561 4.9226 7.82895 4.9226 6.46895C4.9226 5.10895 6.0226 4.00228 7.38927 4.00228C8.75594 4.00228 9.85594 5.10895 9.85594 6.46895C9.85594 6.96895 9.7026 7.43561 9.44927 7.82228L9.9426 8.31561C10.1359 8.50895 10.1359 8.82895 9.9426 9.02228Z"
            fill={color}
          />
        </svg>
      );
    case "call":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 17 17"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11.8352 7.50267C11.5485 7.50267 11.3219 7.26934 11.3219 6.98934C11.3219 6.74267 11.0752 6.22934 10.6619 5.78267C10.2552 5.34934 9.80854 5.096 9.43521 5.096C9.14854 5.096 8.92188 4.86267 8.92188 4.58267C8.92188 4.30267 9.15521 4.06934 9.43521 4.06934C10.1019 4.06934 10.8019 4.42934 11.4152 5.076C11.9885 5.68267 12.3552 6.436 12.3552 6.98267C12.3552 7.26934 12.1219 7.50267 11.8352 7.50267Z"
            fill={color}
          />
          <path
            d="M14.243 7.50228C13.9564 7.50228 13.7297 7.26894 13.7297 6.98894C13.7297 4.62228 11.803 2.70228 9.44302 2.70228C9.15635 2.70228 8.92969 2.46895 8.92969 2.18895C8.92969 1.90895 9.15635 1.66895 9.43635 1.66895C12.3697 1.66895 14.7564 4.05561 14.7564 6.98894C14.7564 7.26894 14.523 7.50228 14.243 7.50228Z"
            fill={color}
          />
          <path
            d="M7.45521 10.3023L6.22187 11.5356C5.96187 11.7956 5.54854 11.7956 5.28187 11.5423C5.20854 11.4689 5.13521 11.4023 5.06187 11.3289C4.37521 10.6356 3.75521 9.90895 3.20187 9.14895C2.65521 8.38895 2.21521 7.62895 1.89521 6.87561C1.58188 6.11561 1.42188 5.38895 1.42188 4.69561C1.42188 4.24228 1.50187 3.80895 1.66187 3.40895C1.82187 3.00228 2.07521 2.62895 2.42854 2.29561C2.85521 1.87561 3.32187 1.66895 3.81521 1.66895C4.00187 1.66895 4.18854 1.70895 4.35521 1.78895C4.52854 1.86895 4.68187 1.98895 4.80187 2.16228L6.34854 4.34228C6.46854 4.50895 6.55521 4.66228 6.61521 4.80895C6.67521 4.94895 6.70854 5.08895 6.70854 5.21561C6.70854 5.37561 6.66187 5.53561 6.56854 5.68895C6.48187 5.84228 6.35521 6.00228 6.19521 6.16228L5.68854 6.68895C5.61521 6.76228 5.58187 6.84895 5.58187 6.95561C5.58187 7.00895 5.58854 7.05561 5.60188 7.10895C5.62188 7.16228 5.64188 7.20228 5.65521 7.24228C5.77521 7.46228 5.98187 7.74895 6.27521 8.09561C6.57521 8.44228 6.89521 8.79561 7.24187 9.14895C7.30854 9.21561 7.38187 9.28228 7.44854 9.34895C7.71521 9.60895 7.72187 10.0356 7.45521 10.3023Z"
            fill={color}
          />
          <path
            d="M14.731 12.5563C14.731 12.743 14.6977 12.9363 14.631 13.123C14.611 13.1763 14.591 13.2296 14.5644 13.283C14.451 13.523 14.3044 13.7496 14.111 13.963C13.7844 14.323 13.4244 14.583 13.0177 14.7496C13.011 14.7496 13.0044 14.7563 12.9977 14.7563C12.6044 14.9163 12.1777 15.003 11.7177 15.003C11.0377 15.003 10.311 14.843 9.54437 14.5163C8.77771 14.1896 8.01104 13.7496 7.25104 13.1963C6.99104 13.003 6.73104 12.8096 6.48438 12.603L8.66437 10.423C8.85104 10.563 9.01771 10.6696 9.15771 10.743C9.19104 10.7563 9.23104 10.7763 9.27771 10.7963C9.33104 10.8163 9.38437 10.823 9.44437 10.823C9.55771 10.823 9.64437 10.783 9.71771 10.7096L10.2244 10.2096C10.391 10.043 10.551 9.91629 10.7044 9.83629C10.8577 9.74296 11.011 9.69629 11.1777 9.69629C11.3044 9.69629 11.4377 9.72296 11.5844 9.78296C11.731 9.84296 11.8844 9.92962 12.051 10.043L14.2577 11.6096C14.431 11.7296 14.551 11.8696 14.6244 12.0363C14.691 12.203 14.731 12.3696 14.731 12.5563Z"
            fill={color}
          />
        </svg>
      );
    case "bitBlog":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 17 17"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.41667 8.95605H6.75C6.47667 8.95605 6.25 9.18272 6.25 9.45605C6.25 9.72939 6.47667 9.95605 6.75 9.95605H9.41667C9.69 9.95605 9.91667 9.72939 9.91667 9.45605C9.91667 9.18272 9.69 8.95605 9.41667 8.95605Z"
            fill={color}
          />
          <path
            d="M6.75 7.29004H8.08333C8.35667 7.29004 8.58333 7.06337 8.58333 6.79004C8.58333 6.51671 8.35667 6.29004 8.08333 6.29004H6.75C6.47667 6.29004 6.25 6.51671 6.25 6.79004C6.25 7.06337 6.47667 7.29004 6.75 7.29004Z"
            fill={color}
          />
          <path
            d="M10.883 1.45605H5.30302C2.87635 1.45605 1.42969 2.90272 1.42969 5.32939V10.9094C1.42969 13.3361 2.87635 14.7827 5.30302 14.7827H10.883C13.3097 14.7827 14.7563 13.3361 14.7563 10.9094V5.32939C14.7563 2.90272 13.3097 1.45605 10.883 1.45605ZM12.0897 10.1227C12.0897 11.4561 11.423 12.1227 10.0897 12.1227H6.08968C4.75635 12.1227 4.08968 11.4561 4.08968 10.1227V6.12272C4.08968 4.78939 4.75635 4.12272 6.08968 4.12272H8.75635C10.0897 4.12272 10.7563 4.78939 10.7563 6.12272V6.78939C10.7563 7.15605 11.0563 7.45605 11.423 7.45605C11.7897 7.45605 12.0897 7.75605 12.0897 8.12272V10.1227Z"
            fill="#393736"
          />
        </svg>
      );
    case "secondaryMarket":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 17 17"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.9167 15.9105C11.561 15.9105 12.0833 15.3881 12.0833 14.7438C12.0833 14.0995 11.561 13.5771 10.9167 13.5771C10.2723 13.5771 9.75 14.0995 9.75 14.7438C9.75 15.3881 10.2723 15.9105 10.9167 15.9105Z"
            fill={color}
          />
          <path
            d="M5.58854 15.9105C6.23287 15.9105 6.75521 15.3881 6.75521 14.7438C6.75521 14.0995 6.23287 13.5771 5.58854 13.5771C4.94421 13.5771 4.42188 14.0995 4.42188 14.7438C4.42188 15.3881 4.94421 15.9105 5.58854 15.9105Z"
            fill={color}
          />
          <path
            d="M3.31521 3.5365L3.18187 5.16983C3.15521 5.48316 3.40188 5.74316 3.71521 5.74316H13.9219C14.2019 5.74316 14.4352 5.52983 14.4552 5.24983C14.5419 4.06983 13.6419 3.10983 12.4619 3.10983H4.26854C4.20187 2.8165 4.06854 2.5365 3.86188 2.30316C3.52854 1.94983 3.06188 1.74316 2.58188 1.74316H1.42188C1.14854 1.74316 0.921875 1.96983 0.921875 2.24316C0.921875 2.5165 1.14854 2.74316 1.42188 2.74316H2.58188C2.78854 2.74316 2.98188 2.82983 3.12188 2.9765C3.26188 3.12983 3.32854 3.32983 3.31521 3.5365Z"
            fill={color}
          />
          <path
            d="M13.7567 6.74316H3.53004C3.25004 6.74316 3.02337 6.9565 2.9967 7.22983L2.7567 10.1298C2.66337 11.2698 3.5567 12.2432 4.6967 12.2432H12.11C13.11 12.2432 13.99 11.4232 14.0634 10.4232L14.2834 7.30983C14.31 7.00316 14.07 6.74316 13.7567 6.74316Z"
            fill={color}
          />
        </svg>
      );
    case "people":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 18 18"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.5164 6.27654C12.4668 6.26945 12.4172 6.26945 12.3676 6.27654C11.2697 6.24112 10.3984 5.34154 10.3984 4.23654C10.3984 3.11029 11.3122 2.18945 12.4455 2.18945C13.5718 2.18945 14.4926 3.1032 14.4926 4.23654C14.4855 5.34154 13.6143 6.24112 12.5164 6.27654Z"
            fill="#292D32"
          />
          <path
            d="M14.8273 11.1852C14.034 11.7165 12.9219 11.9148 11.8948 11.7802C12.164 11.1994 12.3056 10.5548 12.3127 9.87483C12.3127 9.1665 12.1569 8.49358 11.8594 7.90566C12.9077 7.764 14.0198 7.96233 14.8202 8.49358C15.9394 9.23025 15.9394 10.4415 14.8273 11.1852Z"
            fill="#292D32"
          />
          <path
            d="M4.66448 6.27654C4.71406 6.26945 4.76365 6.26945 4.81323 6.27654C5.91115 6.24112 6.7824 5.34154 6.7824 4.23654C6.7824 3.1032 5.86865 2.18945 4.73531 2.18945C3.60906 2.18945 2.69531 3.1032 2.69531 4.23654C2.69531 5.34154 3.56656 6.24112 4.66448 6.27654Z"
            fill="#292D32"
          />
          <path
            d="M4.74208 9.87496C4.74208 10.562 4.89083 11.2137 5.16 11.8016C4.16125 11.9079 3.12 11.6954 2.355 11.1925C1.23583 10.4487 1.23583 9.23746 2.355 8.49371C3.11292 7.98371 4.1825 7.7783 5.18833 7.89163C4.89792 8.48663 4.74208 9.15955 4.74208 9.87496Z"
            fill="#292D32"
          />
          <path
            d="M8.685 12.0147C8.62833 12.0076 8.56458 12.0076 8.50083 12.0147C7.1975 11.9722 6.15625 10.9026 6.15625 9.5851C6.16333 8.23927 7.24708 7.14844 8.6 7.14844C9.94583 7.14844 11.0367 8.23927 11.0367 9.5851C11.0296 10.9026 9.99542 11.9722 8.685 12.0147Z"
            fill="#292D32"
          />
          <path
            d="M6.38813 13.4801C5.31854 14.1955 5.31854 15.3713 6.38813 16.0797C7.60646 16.8942 9.60396 16.8942 10.8223 16.0797C11.8919 15.3642 11.8919 14.1884 10.8223 13.4801C9.61104 12.6655 7.61354 12.6655 6.38813 13.4801Z"
            fill="#292D32"
          />
        </svg>
      );
    case "headPhone":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill={fill}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.83712 12.4329C1.56379 12.4329 1.33712 12.2062 1.33712 11.9329V8.13288C1.30379 6.32621 1.97712 4.61954 3.23045 3.33954C4.48379 2.06621 6.16378 1.36621 7.97045 1.36621C11.6638 1.36621 14.6705 4.37288 14.6705 8.06621V11.8662C14.6705 12.1395 14.4438 12.3662 14.1705 12.3662C13.8971 12.3662 13.6705 12.1395 13.6705 11.8662V8.06621C13.6705 4.92621 11.1171 2.36621 7.97045 2.36621C6.43045 2.36621 5.00378 2.95954 3.94378 4.03954C2.87712 5.12621 2.31045 6.57288 2.33712 8.11954V11.9262C2.33712 12.2062 2.11712 12.4329 1.83712 12.4329Z"
            fill={color}
          />
          <path
            d="M3.9626 8.2998H3.87594C2.47594 8.2998 1.33594 9.43981 1.33594 10.8398V12.0931C1.33594 13.4931 2.47594 14.6331 3.87594 14.6331H3.9626C5.3626 14.6331 6.5026 13.4931 6.5026 12.0931V10.8398C6.5026 9.43981 5.3626 8.2998 3.9626 8.2998Z"
            fill={color}
          />
          <path
            d="M12.1267 8.2998H12.04C10.64 8.2998 9.5 9.43981 9.5 10.8398V12.0931C9.5 13.4931 10.64 14.6331 12.04 14.6331H12.1267C13.5267 14.6331 14.6667 13.4931 14.6667 12.0931V10.8398C14.6667 9.43981 13.5267 8.2998 12.1267 8.2998Z"
            fill={color}
          />
        </svg>
      );

    case "percent":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8.57031 15.2704L15.1103 8.73047"
            stroke="#1E1919"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.98001 10.3701C9.65932 10.3701 10.21 9.81948 10.21 9.14017C10.21 8.46086 9.65932 7.91016 8.98001 7.91016C8.3007 7.91016 7.75 8.46086 7.75 9.14017C7.75 9.81948 8.3007 10.3701 8.98001 10.3701Z"
            stroke="#1E1919"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.519 16.0909C16.1984 16.0909 16.7491 15.5402 16.7491 14.8608C16.7491 14.1815 16.1984 13.6309 15.519 13.6309C14.8397 13.6309 14.2891 14.1815 14.2891 14.8608C14.2891 15.5402 14.8397 16.0909 15.519 16.0909Z"
            stroke="#1E1919"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
            stroke="#1E1919"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // case "heart":
    //   return (
    //     <svg
    //       width={size}
    //       height={size}
    //       viewBox="0 0 25 25"
    //       fill={color}
    //       xmlns="http://www.w3.org/2000/svg"
    //     >
    //       <path
    //         d="M13.2137 21.544C12.8737 21.664 12.3138 21.664 11.9738 21.544C9.07375 20.554 2.59375 16.424 2.59375 9.42398C2.59375 6.33398 5.08375 3.83398 8.15375 3.83398C9.97375 3.83398 11.5838 4.71398 12.5938 6.07398C13.6037 4.71398 15.2238 3.83398 17.0338 3.83398C20.1038 3.83398 22.5938 6.33398 22.5938 9.42398C22.5938 16.424 16.1137 20.554 13.2137 21.544Z"
    //         stroke={color}
    //         strokeWidth="1.5"
    //         strokeLinecap="round"
    //         strokeLinejoin="round"
    //       />
    //     </svg>
    //   );
    case "left":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 8 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 1.5L1 7.5L7 13.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "right":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 8 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 1.5L7 7.5L1 13.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "cornerBottomEl":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 26.375H11C20.3888 26.375 28 18.7638 28 9.375V4.375"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "cornerTopEl":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 31"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M28 4.375H21C11.6112 4.375 4 11.9862 4 21.375V27.375"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "shoppingStroke":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 2H3.74001C4.82001 2 5.67 2.93 5.58 4L4.75 13.96C4.61 15.59 5.89999 16.99 7.53999 16.99H18.19C19.63 16.99 20.89 15.81 21 14.38L21.54 6.88C21.66 5.22 20.4 3.87 18.73 3.87H5.82001"
            stroke="white"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16.25 22C16.9404 22 17.5 21.4404 17.5 20.75C17.5 20.0596 16.9404 19.5 16.25 19.5C15.5596 19.5 15 20.0596 15 20.75C15 21.4404 15.5596 22 16.25 22Z"
            stroke="white"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.25 22C8.94036 22 9.5 21.4404 9.5 20.75C9.5 20.0596 8.94036 19.5 8.25 19.5C7.55964 19.5 7 20.0596 7 20.75C7 21.4404 7.55964 22 8.25 22Z"
            stroke="white"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 8H21"
            stroke="white"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shoppingFill":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16.25 22.5C17.2165 22.5 18 21.7165 18 20.75C18 19.7835 17.2165 19 16.25 19C15.2835 19 14.5 19.7835 14.5 20.75C14.5 21.7165 15.2835 22.5 16.25 22.5Z"
            fill="white"
          />
          <path
            d="M8.25 22.5C9.2165 22.5 10 21.7165 10 20.75C10 19.7835 9.2165 19 8.25 19C7.2835 19 6.5 19.7835 6.5 20.75C6.5 21.7165 7.2835 22.5 8.25 22.5Z"
            fill="white"
          />
          <path
            d="M4.84 3.94L4.64 6.39C4.6 6.86 4.97 7.25 5.44 7.25H20.75C21.17 7.25 21.52 6.93 21.55 6.51C21.68 4.74 20.33 3.3 18.56 3.3H6.27C6.17 2.86 5.97 2.44 5.66 2.09C5.16 1.56 4.46 1.25 3.74 1.25H2C1.59 1.25 1.25 1.59 1.25 2C1.25 2.41 1.59 2.75 2 2.75H3.74C4.05 2.75 4.34 2.88 4.55 3.1C4.76 3.33 4.86 3.63 4.84 3.94Z"
            fill="white"
          />
          <path
            d="M20.5101 8.75H5.17005C4.75005 8.75 4.41005 9.07 4.37005 9.48L4.01005 13.83C3.87005 15.54 5.21005 17 6.92005 17H18.0401C19.5401 17 20.8601 15.77 20.9701 14.27L21.3001 9.6C21.3401 9.14 20.9801 8.75 20.5101 8.75Z"
            fill="white"
          />
        </svg>
      );
    case "dash":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 42 5"
          fill={color}
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="0.835938"
            y="0.462891"
            width="41"
            height="4"
            rx="2"
            fill={color}
          />
        </svg>
      );
    case "down":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 17 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.5 1.3418L8.5 8.3418L15.5 1.3418"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "up":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 17 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1.5 8.8418L8.5 1.8418L15.5 8.8418"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      break;
  }
}

SvgIcon.propTypes = {
  name: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default SvgIcon;

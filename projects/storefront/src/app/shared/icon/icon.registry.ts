export type IconName =
  | 'account'
  | 'bag'
  | 'basket'
  | 'cart'
  | 'cart-add'
  | 'check'
  | 'chevron-down'
  | 'chevron-up'
  | 'close'
  | 'heart'
  | 'heart-filled'
  | 'lock'
  | 'menu'
  | 'minus'
  | 'plus'
  | 'search'
  | 'star'
  | 'wishlist'
  | 'wishlist-add'
  | 'wishlist-filled';

export const ICON_SVG: Record<IconName, string> = {
  account: `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path
        d="M17.25 7C17.25 4.10051 14.8995 1.75 12 1.75C9.10051 1.75 6.75 4.10051 6.75 7C6.75 9.8995 9.10051 12.25 12 12.25C14.8995 12.25 17.25 9.8995 17.25 7Z"
        fill="none"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M22 22C22 20 22 19.5 21 18C20.2 16.8 17 16.167 16.5 16C16 15.833 13.5 15.5 12 15.5C10.5 15.5 8 15.833 7.5 16C7 16.167 3.8 16.8 3 18C2 19.5 2 20 2 22"
        fill="none"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
  bag: `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none">
      <path
        d="M7 8V6.5C7 4.01472 9.01472 2 11.5 2H12.5C14.9853 2 17 4.01472 17 6.5V8"
        stroke="currentColor"
        stroke-width="1.3"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M5.63 8H18.37C19.1685 8 19.8318 8.61996 19.8842 9.41682L20.564 19.6675C20.6404 20.8267 19.717 21.8125 18.5554 21.8125H5.44462C4.28303 21.8125 3.35959 20.8267 3.43604 19.6675L4.11577 9.41682C4.16824 8.61996 4.83153 8 5.63 8Z"
        stroke="currentColor"
        stroke-width="1.3"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
  basket: `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="none">
      <path
        d="m3 14.5-2-7h14l-2 7H3ZM3.333 7.333 6 2M12.667 7.333 10 2"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
  cart: `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path
        d="M1 1H1.5C1.726 1 1.839 1 1.94 1.007C2.52144 1.0463 3.07885 1.2541 3.54413 1.60501C4.00941 1.95592 4.36241 2.43475 4.56 2.983C4.594 3.078 4.625 3.187 4.687 3.403L4.857 4M4.857 4L6.674 10.358C7.149 12.022 7.387 12.854 7.872 13.472C8.30047 14.0169 8.8632 14.4411 9.505 14.703C10.232 15 11.097 15 12.827 15H15.112C16.862 15 17.738 15 18.471 14.698C19.1179 14.431 19.6834 13.9989 20.111 13.445C20.595 12.818 20.826 11.973 21.286 10.284L21.346 10.063C21.909 8.002 22.19 6.971 21.951 6.157C21.7422 5.44369 21.2761 4.83326 20.643 4.444C19.92 4 18.853 4 16.716 4H4.857ZM12 20C12 20.5304 11.7893 21.0391 11.4142 21.4142C11.0391 21.7893 10.5304 22 10 22C9.46957 22 8.96086 21.7893 8.58579 21.4142C8.21071 21.0391 8 20.5304 8 20C8 19.4696 8.21071 18.9609 8.58579 18.5858C8.96086 18.2107 9.46957 18 10 18C10.5304 18 11.0391 18.2107 11.4142 18.5858C11.7893 18.9609 12 19.4696 12 20ZM20 20C20 20.5304 19.7893 21.0391 19.4142 21.4142C19.0391 21.7893 18.5304 22 18 22C17.4696 22 16.9609 21.7893 16.5858 21.4142C16.2107 21.0391 16 20.5304 16 20C16 19.4696 16.2107 18.9609 16.5858 18.5858C16.9609 18.2107 17.4696 18 18 18C18.5304 18 19.0391 18.2107 19.4142 18.5858C19.7893 18.9609 20 19.4696 20 20Z"
        fill="none"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
  'cart-add': `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="none">
      <path
        d="M1 2H2.16667L2.66667 4M2.66667 4L4.33333 10.6667H13L14.6667 4H2.66667Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M4.33325 14C4.88554 14 5.33325 13.5523 5.33325 13C5.33325 12.4477 4.88554 12 4.33325 12C3.78097 12 3.33325 12.4477 3.33325 13C3.33325 13.5523 3.78097 14 4.33325 14Z"
        stroke="currentColor"
        stroke-width="1.5"
      />
      <path
        d="M13 14C13.5523 14 14 13.5523 14 13C14 12.4477 13.5523 12 13 12C12.4477 12 12 12.4477 12 13C12 13.5523 12.4477 14 13 14Z"
        stroke="currentColor"
        stroke-width="1.5"
      />
      <path d="M7.33325 7.33331H9.99992" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
      <path d="M8.66675 8.66667V6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
    </svg>
  `,
  check: `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 20 20" fill="none">
      <path
        d="M4.16675 10L8.33341 14.1667L16.6667 5.83334"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
  'chevron-down': `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 12 8" fill="none">
      <path d="M1 1.5 6 6.5 11 1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `,
  'chevron-up': `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 12 8" fill="none">
      <path d="M1 6.5 6 1.5 11 6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `,
  close: `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 10 10" fill="none">
      <path d="m1 1 8 8m0-8L1 9" stroke="currentColor" stroke-width="1" stroke-linecap="round" />
    </svg>
  `,
  heart: `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="none">
      <path
        d="M14.6666 6.33335C14.6666 4.30832 13.025 2.66669 10.9999 2.66669C9.75982 2.66669 8.66349 3.28232 7.99992 4.22462C7.33635 3.28232 6.24002 2.66669 4.99992 2.66669C2.97488 2.66669 1.33325 4.30832 1.33325 6.33335C1.33325 10 5.66659 13.3334 7.99992 14.1088C8.39779 13.9765 8.85379 13.77 9.33655 13.5"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path d="M12.8037 8.59424L12.7952 12.2391" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M14.6217 10.4L10.977 10.4334" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `,
  'heart-filled': `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" fill="none">
      <path
        d="M5.00004 2.66669C2.975 2.66669 1.33337 4.30832 1.33337 6.33335C1.33337 10 5.66671 13.3334 8.00004 14.1088C10.3334 13.3334 14.6667 10 14.6667 6.33335C14.6667 4.30832 13.0251 2.66669 11 2.66669C9.75994 2.66669 8.66361 3.28232 8.00004 4.22462C7.33647 3.28232 6.24014 2.66669 5.00004 2.66669Z"
        fill="#E30000"
        stroke="#E30000"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
  lock: `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <rect
        x="4.75"
        y="10.75"
        width="14.5"
        height="9.5"
        rx="2"
        fill="none"
        stroke="currentColor"
        stroke-width="1"
        stroke-linejoin="round"
      />
      <path
        d="M8.25 10.5V7.5a3.75 3.75 0 0 1 7.5 0v3"
        fill="none"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
  menu: `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path
        d="M3 6h18M3 12h18M3 18h18"
        fill="none"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
  minus: `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 12 2" fill="none">
      <rect width="12" height="1.5" rx="0.75" fill="currentColor" />
    </svg>
  `,
  plus: `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 12 12" fill="none">
      <rect y="5.25" width="12" height="1.5" rx="0.75" fill="currentColor" />
      <rect
        x="6.75"
        width="12"
        height="1.5"
        rx="0.75"
        transform="rotate(90 6.75 0)"
        fill="currentColor"
      />
    </svg>
  `,
  search: `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path
        d="M21.0001 21L17.3641 17.364M17.3641 17.364C19.0519 15.6762 20.0001 13.387 20.0001 11C20.0001 8.61304 19.0519 6.32384 17.3641 4.636C15.6762 2.94816 13.387 1.99995 11.0001 1.99995C8.61309 1.99995 6.32389 2.94816 4.63606 4.636C2.94822 6.32384 2 8.61304 2 11C2 13.387 2.94822 15.6762 4.63606 17.364C6.32389 19.0518 8.61309 20.0001 11.0001 20.0001C13.387 20.0001 15.6762 19.0518 17.3641 17.364Z"
        fill="none"
        stroke="currentColor"
        stroke-width="1"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
  star: `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 13 13" fill="none">
      <path fill="currentColor" d="m6.5 0 1.607 4.623 4.893.1-3.9 2.956 1.417 4.685L6.5 9.568l-4.017 2.796L3.9 7.679 0 4.723l4.893-.1L6.5 0Z" />
    </svg>
  `,
  wishlist: `
    <svg class="icon-link__heart" aria-hidden="true" focusable="false" viewBox="0 0 1152 1024">
      <path
        d="M1070.96 525.52c2.432-4.384 4.848-8.864 7.2-13.392 1.056-2.048 2.096-4.128 3.136-6.208 2.192-4.368 4.336-8.816 6.4-13.328 0.848-1.824 1.712-3.632 2.528-5.472 2.768-6.192 5.408-12.512 7.92-18.992 0.576-1.504 1.088-3.04 1.664-4.56a389.824 389.824 0 0 0 7.6-22.56 356.8 356.8 0 0 0 4.784-17.456c0.352-1.456 0.768-2.848 1.104-4.32 1.696-7.264 3.152-14.736 4.4-22.336 0.336-2.032 0.592-4.128 0.896-6.192a342.56 342.56 0 0 0 2.784-25.328c0.592-8.224 0.992-16.576 0.992-25.2 0-187.52-145.216-340.032-323.712-340.032-89.584 0-161.664 39.04-219.376 104.656-6.16 6.976-12.192 14.16-18.032 21.712a424.56 424.56 0 0 0-17.856-21.52C485.664 39.264 413.52 0.144 323.84 0.144 145.344 0.128 0.128 152.64 0.128 340.16c0 8.624 0.4 16.976 0.992 25.2 0.176 2.384 0.4 4.736 0.624 7.088 0.576 6.192 1.296 12.272 2.16 18.24 0.304 2.064 0.56 4.16 0.896 6.192 1.248 7.616 2.704 15.072 4.4 22.336 0.336 1.472 0.752 2.864 1.104 4.32a356.768 356.768 0 0 0 12.368 40.016c0.56 1.52 1.072 3.056 1.664 4.56 2.496 6.48 5.152 12.784 7.904 18.992 0.832 1.856 1.696 3.648 2.544 5.472a446.24 446.24 0 0 0 9.536 19.536c2.352 4.544 4.768 9.008 7.2 13.392 0.624 1.104 1.2 2.288 1.824 3.392l0.016-0.016c13.248 23.472 27.392 44.848 40.56 64.704 91.392 137.696 278.768 283.712 371.584 351.744 30.592 22.464 50.896 36.4 54.096 38.784a69.52 69.52 0 0 0 83.264 0c3.2-2.368 23.504-16.32 54.096-38.784 92.816-68.032 280.192-214.048 371.584-351.744 13.152-19.856 27.312-41.232 40.56-64.704l0.016 0.016c0.624-1.104 1.216-2.272 1.84-3.376z m-92.336 25.456C889.28 685.664 696.88 833.6 608.336 897.728l-0.656-0.64c-25.872 18.8-42.976 30.432-46.432 32.784-3.472-2.336-20.576-13.984-46.432-32.784l-0.656 0.64C425.632 833.6 233.216 685.664 143.872 550.976c-13.264-20-26.064-39.696-37.52-59.856l1.04-0.736C81.408 444.48 62.72 396.16 62.72 336.448c0-148.896 114.8-269.68 256.4-270.048 104.512 0.352 179.424 66.336 219.312 160.8v-0.512h0.064a23.296 23.296 0 0 0 22.016 17.088c0.256 0 0.48-0.128 0.736-0.128s0.48 0.128 0.736 0.128a23.264 23.264 0 0 0 22.016-17.088h0.064v0.512C623.952 132.736 698.88 66.752 803.376 66.4c141.6 0.352 256.4 121.152 256.4 270.048 0 59.712-18.688 108.032-44.688 153.92l1.04 0.736c-11.424 20.176-24.24 39.872-37.504 59.872z"
        fill="currentColor"
      />
    </svg>
  `,
  'wishlist-add': `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="18" fill="#fff" />
      <path
        d="M25.5 16.125C25.5 13.8468 23.6532 12 21.375 12C19.9799 12 18.7465 12.6926 18 13.7527C17.2535 12.6926 16.0201 12 14.625 12C12.3468 12 10.5 13.8468 10.5 16.125C10.5 20.25 15.375 24 18 24.8723C18.4476 24.7236 18.9606 24.4912 19.5037 24.1875"
        stroke="currentColor"
        stroke-width="1.28571"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path d="M23.4043 18.6686L23.3947 22.769" stroke="currentColor" stroke-width="1.28571" stroke-linecap="round" />
      <path d="M25.4496 20.6999L21.3493 20.7375" stroke="currentColor" stroke-width="1.28571" stroke-linecap="round" />
    </svg>
  `,
  'wishlist-filled': `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="18" fill="#fff" />
      <path
        d="M14.625 12C12.3468 12 10.5 13.8468 10.5 16.125C10.5 20.25 15.375 24 18 24.8723C20.625 24 25.5 20.25 25.5 16.125C25.5 13.8468 23.6532 12 21.375 12C19.9799 12 18.7465 12.6926 18 13.7527C17.2535 12.6926 16.0201 12 14.625 12Z"
        fill="#E30000"
        stroke="#E30000"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
};

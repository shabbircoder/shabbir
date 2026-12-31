/* eslint-disable */
// All page behaviour (intro, nav, animations, form), unchanged from the HTML preview.
export default function initPortfolio(){

/* ===== Edit your content here ===== */
var EMAIL='shabbir12012003@gmail.com',PHONE='94555188858';
var ICONS={"Dk":"M20.5 5A2.5 2.5 0 0 0 18 7.5 2.5 2.5 0 0 0 15.5 5H12v2a3 3 0 0 0 3 3h1.5v1.5H15A4.5 4.5 0 0 1 10.5 7V5H4a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4h11a4 4 0 0 0 4-4v-5h2a3 3 0 0 0 3-3V5Z","Py":"M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095m9.656 4.364v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088","Aw":"M6.763 11.212c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 01-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 01-.287-.375 6.18 6.18 0 01-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.39-.384-.59-.894-.59-1.533 0-.678.24-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272-.09.04-.184.075-.28.104a.488.488 0 01-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 01.224-.167 4.577 4.577 0 011.005-.36 4.84 4.84 0 011.246-.151c.95 0 1.644.216 2.091.647.44.43.662 1.085.662 1.963v2.586h.016zm-3.24 1.214c.263 0 .534-.048.822-.144a1.78 1.78 0 00.758-.51 1.27 1.27 0 00.272-.512c.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 00-.735-.136 6.02 6.02 0 00-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 6.726a1.398 1.398 0 01-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 01.32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 01.311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 01-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 01-.303.08h-.687c-.15 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32L12.32 7.747l-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08l-.686.001zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 01-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.32.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 00.415-.758.777.777 0 00-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 01-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .36.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 01.24.2.43.43 0 01.071.263v.375c0 .168-.064.256-.184.256a.83.83 0 01-.303-.096 3.652 3.652 0 00-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.16.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926a2.157 2.157 0 01-.583.703c-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167z M.378 15.475c3.384 1.963 7.56 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.44-.2.814.287.383.607-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351zm23.531-.2c.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151l.175-.439c.343-.88.802-2.198.52-2.555-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399z","GP":"M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z","HT":"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z","JS":"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z","Re":"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z","Nx":"M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z","Tw":"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z","No":"M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z","Ex":"M12.262 16.666h1.146l6.975-9.325H19.22zm9.778 1.441v.004l-4.334-5.706-.557.74 4.873 6.682H.945V4.173h9.505l5.026 6.7.574-.772-4.374-5.928h.003l-.719-.945H0v17.544h24zM10.917 8.705a3.8 3.8 0 0 0-1.292-1.183q-.796-.45-1.916-.45c-.746 0-1.37.14-1.906.424a3.76 3.76 0 0 0-1.31 1.12 4.9 4.9 0 0 0-.75 1.581 7.17 7.17 0 0 0 0 3.696c.148.567.402 1.101.75 1.573a3.5 3.5 0 0 0 1.31 1.066q.803.39 1.906.389 1.77 0 2.739-.868.966-.867 1.328-2.457h-1.139q-.271 1.084-.977 1.734-.704.651-1.952.65-.812 0-1.392-.342a3.1 3.1 0 0 1-.957-.869 3.5 3.5 0 0 1-.551-1.182 5 5 0 0 1-.17-1.133 9 9 0 0 0-.015-.286 4.5 4.5 0 0 1 .015-.829c.047-.418.147-.83.296-1.223A3.7 3.7 0 0 1 5.54 9.05a2.9 2.9 0 0 1 .922-.742q.541-.28 1.246-.28c.47 0 .869.093 1.23.28q.541.281.922.742.379.461.587 1.057t.225 1.246H5.625l.004.957h6.182a7.3 7.3 0 0 0-.18-1.924 4.9 4.9 0 0 0-.715-1.68z","Mo":"M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z","Fb":"M19.455 8.369c-.538-.748-1.778-2.285-3.681-4.569-.826-.991-1.535-1.832-1.884-2.245a146 146 0 0 0-.488-.576l-.207-.245-.113-.133-.022-.032-.01-.005L12.57 0l-.609.488c-1.555 1.246-2.828 2.851-3.681 4.64-.523 1.064-.864 2.105-1.043 3.176-.047.241-.088.489-.121.738-.209-.017-.421-.028-.632-.033-.018-.001-.035-.002-.059-.003a7.46 7.46 0 0 0-2.28.274l-.317.089-.163.286c-.765 1.342-1.198 2.869-1.252 4.416-.07 2.01.477 3.954 1.583 5.625 1.082 1.633 2.61 2.882 4.42 3.611l.236.095.071.025.003-.001a9.59 9.59 0 0 0 2.941.568q.171.006.342.006c1.273 0 2.513-.249 3.69-.742l.008.004.313-.145a9.63 9.63 0 0 0 3.927-3.335c1.01-1.49 1.577-3.234 1.641-5.042.075-2.161-.643-4.304-2.133-6.371m-7.083 6.695c.328 1.244.264 2.44-.191 3.558-1.135-1.12-1.967-2.352-2.475-3.665-.543-1.404-.87-2.74-.974-3.975.48.157.922.366 1.315.622 1.132.737 1.914 1.902 2.325 3.461zm.207 6.022c.482.368.99.712 1.513 1.028-.771.21-1.565.302-2.369.273a8 8 0 0 1-.373-.022c.458-.394.869-.823 1.228-1.279zm1.347-6.431c-.516-1.957-1.527-3.437-3.002-4.398-.647-.421-1.385-.741-2.194-.95.011-.134.026-.268.043-.4.014-.113.03-.216.046-.313.133-.689.332-1.37.589-2.025.099-.25.206-.499.321-.74l.004-.008c.177-.358.376-.719.61-1.105l.092-.152-.003-.001c.544-.851 1.197-1.627 1.942-2.311l.288.341c.672.796 1.304 1.548 1.878 2.237 1.291 1.549 2.966 3.583 3.612 4.48 1.277 1.771 1.893 3.579 1.83 5.375-.049 1.395-.461 2.755-1.195 3.933-.694 1.116-1.661 2.05-2.8 2.708-.636-.318-1.559-.839-2.539-1.599.79-1.575.952-3.28.479-5.072zm-2.575 5.397c-.725.939-1.587 1.55-2.09 1.856-.081-.029-.163-.06-.243-.093l-.065-.026c-1.49-.616-2.747-1.656-3.635-3.01-.907-1.384-1.356-2.993-1.298-4.653.041-1.19.338-2.327.882-3.379.316-.07.638-.114.96-.131l.084-.002c.162-.003.324-.003.478 0 .227.011.454.035.677.07.073 1.513.445 3.145 1.105 4.852.637 1.644 1.694 3.162 3.144 4.515z","Cl":"m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"},ICONS_S={Au:'<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 12h3c2 0 2-6 6-6M10.5 12c2 0 2 6 6 6"/>'};
function ico(k){return ICONS[k]?'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+ICONS[k]+'"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICONS_S[k]+'</svg>'}
var SKILLS=[
 ['JS','JavaScript','Frontend','Interaction and app logic'],
 ['Re','React','Frontend','Component-driven interfaces'],
 ['Nx','Next.js','Frontend','Full-stack React framework'],
 ['Tw','Tailwind CSS','Frontend','Fast, consistent styling'],
 ['No','Node.js','Backend','Server-side JavaScript'],
 ['Ex','Express.js','Backend','REST APIs and routing'],
 ['Mo','MongoDB','Backend','Document database'],
 ['Fb','Firebase','Backend','Auth, database and hosting'],
 ['Cl','Claude AI','AI tools','Building and prototyping with AI'],
 ['GP','OpenAI','AI tools','Drafting and problem-solving'],
 ['Au','AI Automation','AI tools','Workflows that run on their own'],
 ['Py','Python','Backend','Scripts, automation and APIs'],
 ['Dk','Docker','DevOps','Containers that run the same everywhere'],
 ['Aw','AWS','Cloud','Hosting and cloud services']
];
/* certificate: [title, issuer, year, image path or ''] - add your real image in the last slot */
var CERTS=[
 ['Claude 101','Claude Academy','2026','/images/claude-101.webp','Course completion badge from Claude Academy, issued December 15, 2026.','https://academy.claude.com/verify/9f47d0a4d5c18498804d4af29d20a839']
];
/* ================================== */
var $=function(s,r){return (r||document).querySelector(s)};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

// render lists
$('#skillList').innerHTML=SKILLS.map(function(k,i){return '<div class="scard" style="--i:'+i+'"><span class="mk">'+ico(k[0])+'</span><div><h3>'+k[1]+'</h3><p>'+k[2]+' · '+k[3]+'</p></div></div>'}).join('');
function fillRow(){var g=$('#skillList'),c=g.querySelectorAll('.scard'),cols=getComputedStyle(g).gridTemplateColumns.split(' ').length,n=c.length,rem=n%cols;c.forEach(function(x){x.style.gridColumn=''});if(rem){if(cols%rem===0){for(var i=n-rem;i<n;i++)c[i].style.gridColumn='span '+cols/rem}else c[n-1].style.gridColumn='span '+(cols-rem+1)}}
fillRow();addEventListener('resize',fillRow);
var names=SKILLS.map(function(k){return k[1]});
function trk(el,arr){var h=arr.map(function(n){return '<span>'+n+'</span>'}).join('');el.innerHTML=h+h}
trk($('#tk1'),names);trk($('#tk2'),names.slice().reverse());
// tilt + settle
document.querySelectorAll('.pcard').forEach(function(c){
 var pin=c.querySelector('.pin');
 c.addEventListener('transitionend',function(e){if(e.target===c.querySelector('.rev')&&e.propertyName==='clip-path'&&c.classList.contains('in'))c.classList.add('done')});
 if(!matchMedia('(hover:hover)').matches)return;
 c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.classList.add('tilting');pin.style.setProperty('--ry',(x*5).toFixed(2)+'deg');pin.style.setProperty('--rx',(-y*4).toFixed(2)+'deg')});
 c.addEventListener('pointerleave',function(){c.classList.remove('tilting');pin.style.setProperty('--ry','0deg');pin.style.setProperty('--rx','0deg')});
});
var mail=$('#mail');mail.textContent=EMAIL;mail.href='mailto:'+EMAIL;$('#fmail').href='mailto:'+EMAIL;$('#fcall').href='tel:'+PHONE;$('#fcall').textContent=PHONE;$('#wa').href='https://wa.me/'+PHONE+'?text='+encodeURIComponent('Hi Shabbir, I found your portfolio and I would like to talk about a project.');

document.querySelectorAll('a[href="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault()})});
// statement words
var WR=[].map.call(document.querySelectorAll('#stmt,.about-cols p,.alead,.cs-side p'),function(el){el.innerHTML=el.textContent.split(' ').map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');return {el:el,w:el.querySelectorAll('.w')}});

// skills title: split into letters
document.querySelectorAll('.dropt').forEach(function(sT){
 sT.innerHTML=sT.textContent.split('').map(function(c,i){return '<span class="l" aria-hidden="true" style="--i:'+i+';--r:'+(i%2?9:-9)+'deg">'+(c===' '?'&nbsp;':c)+'</span>'}).join('');
 sT.lastChild.addEventListener('animationend',function(){sT.classList.add('done')},{once:true});
});
document.querySelectorAll('.alist').forEach(function(ul){[].forEach.call(ul.children,function(li,i){li.style.setProperty('--i',i)})});

// reveal on view
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.2,rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.mask,.dropt,.hair,.pcard,.fcol,.scard,.csoon').forEach(function(el){io.observe(el)});

// scroll: progress, header state, word reveal
var pg=$('#pg'),body=document.body,lastY=0;
var navLinks=[].slice.call(document.querySelectorAll('.right .nav a')),ind=document.getElementById('ind'),navEl=document.querySelector('.right .nav');
function moveInd(t){t=t||navEl.querySelector('a.on');navLinks.forEach(function(a){a.classList.toggle('hv',a===t&&!a.classList.contains('on'))});if(!t){ind.style.opacity=0;return}ind.style.opacity=1;ind.style.left=t.offsetLeft+'px';ind.style.width=t.offsetWidth+'px'}
navLinks.forEach(function(a){a.addEventListener('mouseenter',function(){moveInd(a)})});navEl.addEventListener('mouseleave',function(){moveInd()});addEventListener('resize',function(){moveInd()});
var navSecs=['story','about','technologies','projects','certificates','contact'].map(function(id){return{id:id,el:document.getElementById(id)}});
function onScroll(){
 var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 pg.style.transform='scaleX('+(h>0?y/h:0)+')';
 body.classList.toggle('past',y>innerHeight*.6);
 var hd=document.querySelector('header');
 hd.classList.toggle('hide',y>innerHeight*.6&&y>lastY+4&&!body.classList.contains('open'));
 if(y<lastY-4||y<innerHeight*.6)hd.classList.remove('hide');
 lastY=y;
 var cur='';navSecs.forEach(function(sc){if(sc.el.getBoundingClientRect().top<innerHeight*.45)cur=sc.id});
 navLinks.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)});moveInd();
 var vh=innerHeight;
 WR.forEach(function(x){var r=x.el.getBoundingClientRect();
  var p=Math.min(1,Math.max(0,(vh*.88-r.top)/(r.height+vh*.3)));
  var n=x.w.length;
  for(var i=0;i<n;i++){var o=Math.min(1,Math.max(0,p*(n+3)-i));x.w[i].style.opacity=(.14+.86*o).toFixed(2)}})
}
addEventListener('scroll',function(){requestAnimationFrame(onScroll)},{passive:true});addEventListener('resize',onScroll);onScroll();

// drawer
var bt=$('#bt');
function toggle(force){var o=typeof force==='boolean'?force:!body.classList.contains('open');body.classList.toggle('open',o);bt.setAttribute('aria-expanded',o);bt.setAttribute('aria-label',o?'Close menu':'Open menu')}
bt.onclick=function(){toggle()};$('#bd').onclick=function(){toggle(false)};
document.querySelectorAll('#panel a').forEach(function(a){a.addEventListener('click',function(){toggle(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false)});
$('#top-btn').onclick=function(){scrollTo({top:0,behavior:RM?'auto':'smooth'})};

/* ===== Certificates: framed gallery ===== */
(function(){
 var data=CERTS.map(function(c){return {t:c[0],i:c[1],y:c[2],img:c[3]||'',d:c[4]||'',link:c[5]||'',ph:false}});
  var n=data.length,sec=$('#certificates'),pin=$('#cPin'),track=$('#cTrack'),few=n<3;
 if(few)sec.classList.add('few');
 function esc(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function pad(v){return (v<10?'0':'')+v}
 track.innerHTML=data.map(function(f,i){
  var art=f.img?'<img src="'+esc(f.img)+'" alt="'+esc(f.t)+'" draggable="false">':'<div class="fph"><span class="k">CERTIFICATE</span><strong>'+esc(f.t)+'</strong><i></i><span class="m">'+(f.ph?'Add your certificate here':'Image coming soon')+'</span></div>';
  return '<div class="frame" data-i="'+i+'" role="img" aria-label="'+esc(f.t)+'"><div class="fin"><div class="fpaper"><div class="fimg">'+art+'</div></div></div></div>'}).join('');
 var frames=[].slice.call(track.children),ins=frames.map(function(f){return f.firstChild});
 var dist=0,offs=[];
 function layout(){
  track.style.transform='none';
  if(few){pin.style.height='auto';return}
  var tw=track.offsetWidth;dist=Math.max(0,tw-innerWidth);
  offs=frames.map(function(f){return f.offsetLeft+f.offsetWidth/2-parseFloat(getComputedStyle(track).marginLeft||0)});
  pin.style.height=(innerHeight+dist)+'px';
  update();
 }
 function update(){
  if(few)return;
  var r=pin.getBoundingClientRect(),span=r.height-innerHeight,p=span>0?Math.min(1,Math.max(0,-r.top/span)):0,x=-p*dist,vw=innerWidth,best=0,bd=9;
  track.style.transform='translate3d('+x.toFixed(1)+'px,0,0)';
  for(var i=0;i<n;i++){
   var d=(offs[i]+x-vw/2)/vw,ad=Math.min(1,Math.abs(d));
   if(!RM){ins[i].style.transform='translateY('+(ad*26).toFixed(1)+'px) rotate('+(d*-3.2).toFixed(2)+'deg) scale('+(1-ad*.05).toFixed(3)+')';
   frames[i].style.setProperty('--px',(d*-6).toFixed(2)+'%')}
   if(Math.abs(d)<bd){bd=Math.abs(d);best=i}
  }
 }
 addEventListener('scroll',function(){requestAnimationFrame(update)},{passive:true});
 addEventListener('resize',layout);addEventListener('load',layout);layout();setTimeout(layout,400);
})();

// form -> mailto
$('#form').addEventListener('submit',function(e){
 e.preventDefault();var f=e.target,n=f.name.value.trim(),em=f.email.value.trim(),m=f.message.value.trim(),s=$('#status'),btn=$('#sendBtn');
 if(btn.disabled)return;
 if(!n||!/^\S+@\S+\.\S+$/.test(em)||!m){s.textContent='Add your name, a valid email and a short message.';return}
 btn.disabled=true;btn.classList.add('fly');s.textContent='';
 var NS='http://www.w3.org/2000/svg',br=btn.getBoundingClientRect(),x0=br.left+br.width-30,y0=br.top+br.height/2,
  vw=innerWidth,vh=innerHeight,
  d='M'+x0+' '+y0+' C'+(x0+140)+' '+(y0+90)+' '+(vw*.16)+' '+(vh*.82)+' '+(vw*.1)+' '+(vh*.5)+
    ' S'+(vw*.14)+' '+(vh*.08)+' '+(vw*.4)+' '+(vh*.14)+
    ' S'+(vw*.55)+' '+(vh*.7)+' '+(vw*.68)+' '+(vh*.42)+
    ' S'+(vw*.82)+' '+(vh*.1)+' '+(vw+140)+' '+(vh*.04);
 var pl=document.createElement('div');pl.className='plane';
 pl.innerHTML='<svg viewBox="0 0 24 24" fill="#000" stroke="#efeee9" stroke-width="1.1" stroke-linejoin="round" style="paint-order:stroke"><path d="M22 2 15 22l-4-9-9-4z"/><path d="M22 2 11 13" fill="none"/></svg>';
 pl.style.offsetPath="path('"+d+"')";
 var tr=document.createElementNS(NS,'svg');tr.setAttribute('class','trail');
 tr.innerHTML='<defs><mask id="tm" maskUnits="userSpaceOnUse" x="-300" y="-300" width="'+(vw+600)+'" height="'+(vh+600)+'"><path id="tmp" d="'+d+'" fill="none" stroke="#fff" stroke-width="8" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></mask></defs><path d="'+d+'" mask="url(#tm)"/>';
 document.body.appendChild(tr);document.body.appendChild(pl);
 var T=3600,ease='cubic-bezier(.4,.1,.5,.95)';
 tr.querySelector('#tmp').animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:T,easing:ease,fill:'forwards'});
 var fade=tr.animate([{opacity:1},{opacity:1,offset:.8},{opacity:0}],{duration:T+900,fill:'forwards'});
 var pa=pl.animate([{offsetDistance:'0%',transform:'scale(.6)'},{offsetDistance:'12%',transform:'scale(1.4)',offset:.12},{offsetDistance:'100%',transform:'scale(1.8)'}],{duration:T,easing:ease,fill:'forwards'});
 setTimeout(function(){btn.classList.add('done');btn.querySelector('.sl').textContent='On its way'},500);
 pa.onfinish=function(){pl.remove()};fade.onfinish=function(){tr.remove()};
 setTimeout(function(){
  location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Project enquiry from '+n)+'&body='+encodeURIComponent(m+'\n\n'+n+' ('+em+')');
  s.textContent='Your email app is opening. Press send there to finish.';
 },T-200);
 setTimeout(function(){f.reset()},T+100);
 setTimeout(function(){btn.disabled=false;btn.classList.remove('fly','done');btn.querySelector('.sl').textContent='Send another message'},T+1500);
});

// intro: hold 2s, then lift the curtain and start the hero
(function(){
 var it=$('#intro'),root=document.documentElement;
 setTimeout(function(){it.classList.add('out');setTimeout(function(){root.classList.remove('pre')},260);setTimeout(function(){it.remove()},1100)},2300);
})();

// typewriter: types, pauses, deletes, next word
(function(){
 var el=$('#typed'),W=['Web Developer','AI Expert'],wi=0,ci=0,del=false;
 function tick(){
  var w=W[wi],t=90;
  if(!del){ci++;el.textContent=w.slice(0,ci);if(ci===w.length){del=true;t=1500}}
  else{ci--;el.textContent=w.slice(0,ci);t=45;if(ci===0){del=false;wi=(wi+1)%W.length;t=350}}
  setTimeout(tick,t);
 }
 setTimeout(tick,2900);
})();

// clock
function tick(){try{$('#clock').textContent='Local time '+new Intl.DateTimeFormat('en-IN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata',hour12:false}).format(new Date())+' IST'}catch(e){}}
tick();setInterval(tick,30000);

}

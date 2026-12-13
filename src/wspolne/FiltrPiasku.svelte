<defs>
  <filter id="piasek" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="szum" />
    <feDisplacementMap in="SourceGraphic" in2="szum" scale="7" xChannelSelector="R" yChannelSelector="G" result="krawedz" />
    <feColorMatrix in="szum" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3 2.2" result="ziarno" />
    <feComposite in="krawedz" in2="ziarno" operator="in" />
  </filter>
  <filter id="piasek-krawedz" x="-5%" y="-100%" width="110%" height="300%">
    <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" seed="3" result="szum" />
    <feDisplacementMap in="SourceGraphic" in2="szum" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
  </filter>
</defs>

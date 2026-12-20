<defs>
  <filter id="piasek-krawedz" x="-5%" y="-100%" width="110%" height="300%">
    <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" seed="3" result="szum" />
    <feDisplacementMap in="SourceGraphic" in2="szum" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
  </filter>
</defs>

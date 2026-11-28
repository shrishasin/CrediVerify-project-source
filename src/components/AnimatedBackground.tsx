const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 gradient-bg overflow-hidden -z-10">
      {/* Soft floating shapes */}
      <div className="floating-shape w-72 h-72 top-[10%] left-[5%] bg-primary" style={{ animationDelay: '0s' }} />
      <div className="floating-shape w-96 h-96 top-[50%] right-[10%] bg-accent" style={{ animationDelay: '5s' }} />
      <div className="floating-shape w-64 h-64 bottom-[15%] left-[30%] bg-info" style={{ animationDelay: '10s' }} />

      {/* Particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 15}s`,
            animationDuration: `${Math.random() * 10 + 10}s`,
          }}
        />
      ))}

      {/* Soft glow orbs */}
      <div className="absolute w-[500px] h-[500px] rounded-full top-1/4 left-0 bg-[hsl(210_60%_85%/0.3)] blur-[120px]" />
      <div className="absolute w-[400px] h-[400px] rounded-full bottom-1/4 right-0 bg-[hsl(20_50%_88%/0.3)] blur-[120px]" />
    </div>
  );
};

export default AnimatedBackground;

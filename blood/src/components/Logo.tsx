const Logo = ({ className }: { className: string }) => {
  return (
    <img
      src="https://cdn.dribbble.com/userupload/26255768/file/original-de01cccd8c317f5acaea9f43e9b3c71f.png?resize=752x564&vertical=center"
      className={`rounded-full ${className}`}
    />
  );
};

export default Logo;

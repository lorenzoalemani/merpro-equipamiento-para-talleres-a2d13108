import dividerImg from "@/assets/divider-studio.png";

const DividerImage = () => {
  return (
    <section className="w-full">
      <img
        src={dividerImg}
        alt="MerPro Studio"
        className="w-full h-auto object-cover"
      />
    </section>
  );
};

export default DividerImage;

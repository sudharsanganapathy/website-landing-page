function Hero() {
  return (
    <div className="h-[80vh] flex flex-col justify-center items-center text-center">
      <h1 className="text-6xl font-bold mb-4">
        Discover Your Style
      </h1>

      <p className="text-gray-500 text-lg">
        Premium Fashion Collection
      </p>

      <button className="mt-6 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 duration-300">
        Shop Now
      </button>
    </div>
  );
}

export default Hero;
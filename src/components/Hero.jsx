import profile from "../assets/profile.jpg";

function Hero() {
  return (
   <section className="
  min-h-screen flex items-center justify-center
  bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900
  px-6 text-center relative overflow-hidden
">

  <div className="max-w-3xl">

    {/* Profile Image */}
    <img
      src={profile}
      alt="Dhruv"
      className="
        w-40 h-40 mx-auto mb-6
        rounded-full object-cover
        border-4 border-blue-400
        shadow-lg
      "
    />

    <p className="text-blue-400 text-lg mb-3">
      Hi, I'm Dhruv 👋
    </p>

    <h1 className="text-5xl md:text-6xl font-bold mb-6">
      BTech CSE Student & <br />
      <span className="text-blue-400">Full Stack Developer</span>
    </h1>

    <p className="text-gray-400 text-lg mb-10">
      Passionate about building modern web applications and solving
      real-world problems using technology.
    </p>
<a
  href="/resume.pdf"
  download
  className="
    px-8 py-3 rounded-lg
    border border-blue-400 text-blue-400
    hover:bg-blue-400 hover:text-white
    transition font-medium
  "
>
  Download Resume
</a>

<a
  href="https://www.linkedin.com/in/your-userhttps://www.linkedin.com/in/dhruv-567ba7286?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_appname/"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
>
  Connect on LinkedIn
</a>

  </div>
</section>

  );
}

export default Hero;

import { Card, CardContent } from "../../components/ui/card";

export default function HeroBanner() {
  return (
    <Card className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-200 shadow-sm">
      <CardContent className="p-0">
        {/* <div className="w-full h-[45vh] md:h-[50vh] rounded-4xl bg-[#336F7A] flex items-center px-6 md:px-20">
          <div className="max-w-3xl text-white">
            <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">
              Selamat Datang di Studyfirst
            </h1>
          </div>
        </div> */}
        <img
          src="/cover linkdln.png"
          alt="Hero Banner"
          className="w-full h-auto object-cover rounded-2xl sm:rounded-3xl"
        />
      </CardContent>
    </Card>
  );
}
import { useState } from "react";
import { useAuth} from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const success = await login(email, password);
    if (success) {
      navigate("/admin");
    } else {
      setError("Email atau password salah.");
    }

    setLoading(false);
  };

  return (
    <div className="w-full min-h-screen bg-white flex items-center justify-center p-6">
      <Card className="w-full max-w-md shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">
            Masuk ke Akun Anda
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan email Anda"
                className="rounded-xl"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password Anda"
                className="rounded-xl"
                required
              />
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <Button
              type="submit"
              className="w-full rounded-xl py-2 text-base bg-linear-to-r from-[#2E6E7B] to-[#1A8E9A] text-black font-bold"
              disabled={loading}
            >
              {loading ? "Loading..." : "Login"}
            </Button>
            <Button
              type="button"
              className="w-full rounded-xl py-2 text-base bg-gray-200 text-black font-bold"
              onClick={() => navigate("/")}
            >
                Kembali ke Beranda
            </Button>
          </form>
        </CardContent>
        {/* <CardFooter className="flex justify-center p-4 text-sm text-gray-500">
          © {new Date().getFullYear()} Storefront — Admin Access
        </CardFooter> */}
      </Card>
    </div>
  );
}
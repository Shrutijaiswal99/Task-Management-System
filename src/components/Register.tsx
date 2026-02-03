import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { UserPlus, Mail, Lock, CheckCircle2 } from 'lucide-react';

interface RegisterProps {
  onToggleMode: () => void;
}

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4 },
  }),
};

export default function Register({ onToggleMode }: RegisterProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setSuccess(false);

    if (!email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    const { error } = await signUp(email, password);

    if (error) {
      setError(error.message || 'Failed to create account');
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 overflow-hidden flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl"
          animate={{ y: [0, 50, 0], x: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl"
          animate={{ y: [0, -50, 0], x: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <motion.div
        className="relative w-full max-w-md"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="glass-lg rounded-2xl p-8 md:p-10 relative z-10">
          <motion.div
            className="text-center mb-8"
            custom={0}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              className="inline-block mb-6"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-4 rounded-xl glow-accent">
                <UserPlus className="w-8 h-8 text-white" />
              </div>
            </motion.div>

            <h1 className="text-4xl font-bold mb-2 gradient-text">Get Started</h1>
            <p className="text-slate-400">Create your account and start managing tasks</p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-500/10 border border-red-500/30 text-red-300 px-4 py-3 rounded-lg text-sm backdrop-blur"
              >
                {error}
              </motion.div>
            )}

            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-4 py-3 rounded-lg text-sm backdrop-blur flex items-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                Account created! You can now sign in.
              </motion.div>
            )}

            <motion.div custom={1} variants={itemVariants} initial="hidden" animate="visible">
              <label className="block text-sm font-medium text-slate-300 mb-3">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none backdrop-blur transition-all disabled:opacity-50"
                  placeholder="you@example.com"
                  disabled={loading || success}
                />
              </div>
            </motion.div>

            <motion.div custom={2} variants={itemVariants} initial="hidden" animate="visible">
              <label className="block text-sm font-medium text-slate-300 mb-3">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none backdrop-blur transition-all disabled:opacity-50"
                  placeholder="••••••••"
                  disabled={loading || success}
                />
              </div>
            </motion.div>

            <motion.div custom={3} variants={itemVariants} initial="hidden" animate="visible">
              <label className="block text-sm font-medium text-slate-300 mb-3">Confirm Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none backdrop-blur transition-all disabled:opacity-50"
                  placeholder="••••••••"
                  disabled={loading || success}
                />
              </div>
            </motion.div>

            <motion.button
              type="submit"
              disabled={loading || success}
              custom={4}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold py-3 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 opacity-0 group-hover:opacity-20 transition-opacity" />
              <span className="relative flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Creating Account...
                  </>
                ) : (
                  <>
                    <UserPlus className="w-5 h-5" />
                    Create Account
                  </>
                )}
              </span>
            </motion.button>
          </form>

          <motion.div custom={5} variants={itemVariants} initial="hidden" animate="visible" className="mt-8 text-center">
            <p className="text-slate-400">
              Already have an account?{' '}
              <motion.button
                onClick={onToggleMode}
                whileHover={{ scale: 1.05 }}
                className="text-transparent bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text font-semibold hover:from-emerald-300 hover:to-teal-300 transition-all"
              >
                Sign In
              </motion.button>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import {
  ArrowLeftRight,
  CalendarDays,
  CircleCheck,
  FileText,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router";
import type { RootState } from "../store";
import { setTemp } from "../store/temp/actions";
import { Alert, AlertDescription } from "../components/ui/alert";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";

const quickActions: {
  label: string;
  description: string;
  to: string;
  icon: LucideIcon;
}[] = [
  {
    label: "Account Details",
    description: "Balance and recent transactions",
    to: "/account-details",
    icon: FileText,
  },
  {
    label: "Beneficiaries",
    description: "View and manage payees",
    to: "/my-beneficiaries",
    icon: Users,
  },
  {
    label: "Fund Transfer",
    description: "Send money with OTP",
    to: "/sendMoney",
    icon: ArrowLeftRight,
  },
];

const formatToday = () =>
  new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(new Date());

const Homepage = () => {
  const user = useSelector((state: RootState) => state.user?.user);
  const today = formatToday();
  console.log("User data from Redux store:", user);

  /** TODO: Remove these TEMP selectors later */
  const temp = useSelector((state: RootState) => state.temp.temp);
  console.log("Current temperature from Redux store:", temp);

  const dispatch = useDispatch();
  useEffect(() => {
    // Example of dispatching an action to set the temperature
    dispatch(setTemp(25)); // Set the temperature to 25 degrees
  }, []);
  /** TODO: Remove these TEMP selectors later */

  return (
    <div className="dashboard-page space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1>Hello, {user?.holderName}!</h1>
          <p className="text-sm text-muted-foreground">
            Here’s your account summary
          </p>
        </div>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="size-4" aria-hidden="true" />
          <time>{today}</time>
        </p>
      </header>

      <Card className="border-0 bg-linear-to-br from-blue-600 to-blue-800 py-0 text-white shadow-lg ring-0">
        <CardContent className="grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-start">
          <div className="flex items-center gap-4">
            <Avatar className="size-14 after:border-white/20">
              <AvatarFallback className="bg-white/15 text-white">
                <UserRound className="size-7" aria-hidden="true" />
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <p className="text-xl font-semibold">{user?.holderName}</p>
              <Badge
                variant="secondary"
                className="border-0 bg-white/15 text-white"
              >
                {user?.accountType} Account
              </Badge>
            </div>
          </div>

          <div className="sm:text-right">
            <p className="text-sm text-blue-100">Available Balance</p>
            <p className="text-3xl font-bold tracking-tight tabular-nums">
              {user?.availableBalance}
            </p>
          </div>

          <div className="sm:col-span-2">
            <p className="text-sm text-blue-100">Account Number</p>
            <p className="text-lg font-semibold tracking-wide tabular-nums">
              {user?.accountNumber}
            </p>
          </div>
        </CardContent>
      </Card>

      <nav aria-label="Quick actions" className="grid gap-4 sm:grid-cols-3">
        {quickActions.map(({ label, description, to, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="group rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-blue-600/40"
          >
            <Card className="h-full transition-shadow group-hover:shadow-md group-hover:ring-blue-600/30">
              <CardContent className="flex items-center gap-3 text-left sm:flex-col sm:gap-2 sm:py-4 sm:text-center">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-semibold text-foreground">{label}</span>
                  <span className="text-xs text-muted-foreground">
                    {description}
                  </span>
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </nav>

      <Alert
        role="status"
        className="border-emerald-200 bg-emerald-50 text-emerald-900"
      >
        <CircleCheck className="text-emerald-600" aria-hidden="true" />
        <AlertDescription className="text-emerald-900">
          Your last login was on <strong>{user?.lastLoginAt}</strong>
        </AlertDescription>
      </Alert>
    </div>
  );
};

export default Homepage;

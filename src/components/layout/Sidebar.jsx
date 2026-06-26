import { NavLink } from 'react-router-dom'
import { Receipt, FileText, CreditCard } from 'lucide-react'
import { Store } from 'lucide-react'
import {
    LayoutDashboard, TrendingUp, Users, Landmark, Wallet, Home,
    GraduationCap, BookOpen, UserCheck, ClipboardList,
    ShoppingCart, User2, Truck, Settings, Tag,
} from 'lucide-react'


const navGroups = [
    {
        label: 'Main', items: [
            { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },

        ]
    },
    {
        label: 'Inflow Management', items: [
            { label: 'Inflow', icon: TrendingUp, path: '/inflow' },
            { label: 'Investor', icon: Users, path: '/inflow/investor' },
            { label: 'Lender', icon: Landmark, path: '/inflow/lender' },
            { label: 'Owner Income', icon: Wallet, path: '/inflow/owner-income' },
        ]
    },
    {
        label: 'Outflow Management', items: [
            { label: 'Outflow', icon: Receipt, path: '/outflow' },
            { label: 'Expense Log', icon: FileText, path: '/outflow/expense-log' },
            { label: 'Payment Log', icon: CreditCard, path: '/outflow/payment-log' },
            { label: 'Vendor', icon: Store, path: '/vendors' },
        ]
    },

    {
        label: 'Education', items: [
            { label: 'Students', icon: GraduationCap, path: '/education/students' },
            { label: 'Courses', icon: BookOpen, path: '/education/courses' },
            { label: 'Instructors', icon: UserCheck, path: '/education/instructors' },
            { label: 'Enrollments', icon: ClipboardList, path: '/education/enrollments' },
        ]
    },
    {
        label: 'HR', items: [
            { label: 'Employees', icon: User2, path: '/hr/employees' },
        ]
    },
    {
        label: 'Sales & Orders', items: [
            { label: 'Orders', icon: ShoppingCart, path: '/sales/orders' },
            { label: 'Customers', icon: Users, path: '/sales/customers' },
            { label: 'Shipments', icon: Truck, path: '/sales/shipments' },
        ]
    },
    {
        label: 'Expenses', items: [
            { label: 'Family Expenses', icon: Home, path: '/personal/family-expenses' },
            { label: 'Personal Expense', icon: Users, path: '/personal/personal-expense' },
            { label: 'Business Expense', icon: Home, path: '/personal/business-expenses' },
        ]
    },
    {
        label: 'Settings', items: [
            { label: 'Payment Methods', icon: Wallet, path: '/settings/payment-methods' },
            { label: 'Category Name', icon: Tag, path: '/settings/category-name' }, ,
            { label: 'Settlement Types', icon: Settings, path: '/settings/settlement-types' },
            { label: 'Types', icon: Settings, path: '/settings/types' },

        ]
    },
]
export default function Sidebar() {
    return (
        <aside className="w-64 bg-primary text-white h-screen overflow-y-auto p-4">
            <div className="text-lg font-medium mb-6 px-2">PREE FIN</div>

            {navGroups.map(group => (
                <div key={group.label} className="mb-5">
                    <p className="text-xs uppercase text-white/50 px-2 mb-2">{group.label}</p>
                    {group.items.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2 rounded text-sm mb-1
                ${isActive ? 'bg-accent text-primary font-medium' : 'text-white/80 hover:bg-white/10'}`
                            }
                        >
                            <item.icon size={16} />
                            {item.label}
                        </NavLink>
                    ))}
                </div>
            ))}
        </aside>
    )
}
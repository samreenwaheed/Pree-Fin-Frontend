import { createBrowserRouter } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import DashboardLayout from '../components/layout/DashboardLayout'
import Login from '../pages/auth/Login'
import Dashboard from '../pages/dashboard/Dashboard'
import InflowList from '../pages/inflow/InflowList'
import InflowLog from '../pages/inflow/InflowLog'
import InvestorList from '../pages/inflow/InvestorList'
import LenderList from '../pages/inflow/LenderList'
import OwnerIncomeList from '../pages/inflow/OwnerIncomeList'
import OutflowList from '../pages/outflow/OutflowList'
import ExpenseLog from '../pages/outflow/ExpenseLog'
import PaymentLog from '../pages/outflow/PaymentLog'
import VendorList from '../pages/vendor/VendorList'
import StudentList from '../pages/education/StudentList'
import CourseList from '../pages/education/CourseList'
import InstructorList from '../pages/education/InstructorList'
import EnrollmentList from '../pages/education/EnrollmentList'
import OrderList from '../pages/sales/OrderList'
import CustomerList from '../pages/sales/CustomerList'
import ShipmentList from '../pages/sales/ShipmentList'
import EmployeeList from '../pages/hr/EmployeeList'
import FamilyExpenseList from '../pages/personal/FamilyExpenseList'
import PersonalExpenseList from '../pages/personal/PersonalExpenseList'
import BusinessExpenseList from '../pages/personal/BusinessExpenseList'
import TypeList from '../pages/settings/TypeList'
import PaymentMethodList from '../pages/settings/PaymentMethodList'
import CategoryNameList from '../pages/settings/CategoryNameList'
import SettlementTypeList from '../pages/settings/SettlementTypeList'

export const router = createBrowserRouter([
    { path: '/login', element: <Login /> },
    {
        path: '/',
        element: (
            <ProtectedRoute>
                <DashboardLayout />
            </ProtectedRoute>
        ),
        children: [
            { path: 'dashboard', element: <Dashboard /> },

            // Inflow
            { path: 'inflow', element: <InflowList /> },
            { path: 'inflow/log', element: <InflowLog /> },
            { path: 'inflow/investor', element: <InvestorList /> },
            { path: 'inflow/lender', element: <LenderList /> },
            { path: 'inflow/owner-income', element: <OwnerIncomeList /> },

            // Outflow
            { path: 'outflow', element: <OutflowList /> },
            { path: 'outflow/expense-log', element: <ExpenseLog /> },
            { path: 'outflow/payment-log', element: <PaymentLog /> },
            { path: 'vendors', element: <VendorList /> },

            // Education
            { path: 'education/students', element: <StudentList /> },
            { path: 'education/courses', element: <CourseList /> },
            { path: 'education/instructors', element: <InstructorList /> },
            { path: 'education/enrollments', element: <EnrollmentList /> },

            // Sales
            { path: 'sales/orders', element: <OrderList /> },
            { path: 'sales/customers', element: <CustomerList /> },
            { path: 'sales/shipments', element: <ShipmentList /> },

            // HR
            { path: 'hr/employees', element: <EmployeeList /> },

            // Personal / Expenses
            { path: 'personal/family-expenses', element: <FamilyExpenseList /> },
            { path: 'personal/personal-expense', element: <PersonalExpenseList /> },
            { path: 'personal/business-expenses', element: <BusinessExpenseList /> },

            // Settings
            { path: 'settings/types', element: <TypeList /> },
            { path: 'settings/payment-methods', element: <PaymentMethodList /> },
            { path: 'settings/category-name', element: <CategoryNameList /> },
            { path: 'settings/settlement-types', element: <SettlementTypeList /> },
        ],
    },
])
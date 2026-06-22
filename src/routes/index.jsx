import { createBrowserRouter } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import DashboardLayout from '../components/layout/DashboardLayout'
import Login from '../pages/auth/Login'
import Dashboard from '../pages/dashboard/Dashboard'
import InflowList from '../pages/inflow/InflowList'
import InflowLog from '../pages/inflow/InflowLog'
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
import EmployeeList from '../pages/hr/EmployeeList'
import ShipmentList from '../pages/sales/ShipmentList'
import FamilyExpenseList from '../pages/personal/FamilyExpenseList'
import PersonalExpenseList from '../pages/personal/PersonalExpenseList'
import ExpenseTypeList from '../pages/settings/ExpenseTypeList'
import PaymentMethodList from '../pages/settings/PaymentMethodList'
import SettlementTypeList from '../pages/settings/SettlementTypeList'
import InvestorList from '../pages/inflow/InvestorList'
import LenderPage from '../pages/dashboard/LenderPage';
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
            { path: 'inflow', element: <InflowList /> },
            { path: 'inflow/log', element: <InflowLog /> },
            { path: 'outflow', element: <OutflowList /> },
            { path: 'outflow/expense-log', element: <ExpenseLog /> },
            { path: 'outflow/payment-log', element: <PaymentLog /> },
            { path: 'vendors', element: <VendorList /> },
            { path: 'education/students', element: <StudentList /> },
            { path: 'education/courses', element: <CourseList /> },
            { path: 'education/instructors', element: <InstructorList /> },
            { path: 'education/enrollments', element: <EnrollmentList /> },
            { path: 'sales/orders', element: <OrderList /> },
            { path: 'sales/customers', element: <CustomerList /> },
            { path: 'hr/employees', element: <EmployeeList /> },
            { path: 'sales/shipments', element: <ShipmentList /> },
            { path: 'personal/family-expense', element: <FamilyExpenseList /> },
            { path: 'personal/personal-expense', element: <PersonalExpenseList /> },
            { path: 'settings/expense-types', element: <ExpenseTypeList /> },
            { path: 'settings/payment-methods', element: <PaymentMethodList /> },
            { path: 'settings/settlement-types', element: <SettlementTypeList /> },
            { path: 'inflow/investor', element: <InvestorList /> },
            {
                path: 'lender', element: <LenderPage />
            }
        ],
    },
])
import { Header } from "./Header"
import Balance from "./Balance"
import Income from "./Income"
import Expense from "./Expense"

export default function Dashboard() {
    return (
        <>
            <Header />
            <main className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <Balance />
                <Income />
                <Expense />
            </main>
        </>
    )
}

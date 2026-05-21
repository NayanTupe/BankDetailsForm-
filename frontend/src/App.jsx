import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import Signup from "./components/Signup";

const API_URL = "http://localhost/backend";

function App() {
  const [authView, setAuthView] = useState("login");

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("adminLogin") === "true"
  );

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const [loginError, setLoginError] = useState("");

  const [banks, setBanks] = useState([]);
  const [selectedBankId, setSelectedBankId] = useState("");

  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState("");

  const [selectedData, setSelectedData] = useState(null);

  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      fetchBanks();
    }
  }, [isLoggedIn]);

  const handleLoginInput = (event) => {
    setLoginData({
      ...loginData,
      [event.target.name]: event.target.value,
    });
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoginError("");

    try {
      const response = await axios.post(`${API_URL}/login.php`, loginData);

      if (response.data.status) {
        localStorage.setItem("adminLogin", "true");
        setIsLoggedIn(true);
      } else {
        setLoginError(response.data.message);
      }
    } catch (error) {
      setLoginError("Login API error. Please check backend.");
      console.log(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminLogin");
    setIsLoggedIn(false);
    setSelectedBankId("");
    setSelectedUserId("");
    setSelectedData(null);
    setUsers([]);
  };

  const fetchBanks = async () => {
    try {
      const response = await axios.get(`${API_URL}/banks.php`);
      setBanks(response.data);
    } catch (error) {
      console.log("Banks error:", error);
    }
  };

  const handleBankChange = async (event) => {
    const bankId = event.target.value;

    setSelectedBankId(bankId);
    setSelectedUserId("");
    setUsers([]);
    setSelectedData(null);

    if (!bankId) return;

    setLoadingUsers(true);

    try {
      const response = await axios.get(`${API_URL}/users.php?bankId=${bankId}`);
      setUsers(response.data);
    } catch (error) {
      console.log("Users error:", error);
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleUserChange = async (event) => {
    const userId = event.target.value;

    setSelectedUserId(userId);
    setSelectedData(null);

    if (!userId) return;

    setLoadingDetails(true);

    try {
      const response = await axios.get(
        `${API_URL}/user-details.php?userId=${userId}`
      );

      setSelectedData(response.data);
    } catch (error) {
      console.log("User details error:", error);
    } finally {
      setLoadingDetails(false);
    }
  };

  const selectedBank = banks.find(
    (bank) => String(bank.id) === String(selectedBankId)
  );

  const selectedUser = users.find(
    (user) => String(user.id) === String(selectedUserId)
  );

  if (!isLoggedIn && authView === "signup") {
    return <Signup onShowLogin={() => setAuthView("login")} />;
  }

  if (!isLoggedIn) {
    return (
      <div className="loginPage">
        <div className="loginLeft">
          <span className="loginBadge">Admin Portal</span>

          <h1>BankDetails Secure Dashboard</h1>

          <p>
            Login as admin to access customer profiles, bank users and
            transaction details.
          </p>
        </div>

        <form className="loginCard" onSubmit={handleLogin}>
          <div className="loginLogo">BD</div>

          <h2>Admin Login</h2>

          <p>Enter your credentials to continue.</p>

          <div className="loginField">
            <label>Username</label>

            <input
              type="text"
              name="username"
              value={loginData.username}
              onChange={handleLoginInput}
              placeholder="Enter username"
            />
          </div>

          <div className="loginField">
            <label>Password</label>

            <input
              type="password"
              name="password"
              value={loginData.password}
              onChange={handleLoginInput}
              placeholder="Enter password"
            />
          </div>

          {loginError && <div className="loginError">{loginError}</div>}

          <button type="submit" className="loginButton">
            Login
          </button>

          <small className="demoText">
            New admin?{" "}
            <span className="linkText" onClick={() => setAuthView("signup")}>
              Create account
            </span>
          </small>
        </form>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="appHeader">
        <div className="brand">
          <div className="brandMark">BD</div>

          <div>
            <h1>BankDetails</h1>
            <p>Premium Customer Banking Portal</p>
          </div>
        </div>

        <button className="logoutBtn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <section className="heroSection">
        <div>
          <span className="heroLabel">Admin Dashboard</span>

          <h2>Bank User Dashboard</h2>

          <p>
            Select bank and user to view complete profile, balance summary and
            latest debit/credit transactions.
          </p>
        </div>

        <div className="heroCard">
          <span>Total Banks</span>
          <strong>{banks.length}</strong>
          <small>Connected from MySQL</small>
        </div>
      </section>

      <section className="formSection">
        <div className="formCard">
          <div className="cardTop">
            <div className="stepNumber">01</div>

            <div>
              <h3>Select Bank</h3>
              <p>Choose bank first</p>
            </div>
          </div>

          <div className="inputGroup">
            <label>Bank Name</label>

            <select value={selectedBankId} onChange={handleBankChange}>
              <option value="">Select bank</option>

              {banks.map((bank) => (
                <option key={bank.id} value={bank.id}>
                  {bank.name}
                </option>
              ))}
            </select>
          </div>

          {selectedBank && (
            <div className="infoBox">
              <span>Selected Bank</span>
              <h4>{selectedBank.name}</h4>
              <p>{selectedBank.branch}</p>
              <small>{selectedBank.ifsc}</small>
            </div>
          )}
        </div>

        <div className="formCard">
          <div className="cardTop">
            <div className="stepNumber">02</div>

            <div>
              <h3>Select User</h3>
              <p>Users load after bank selection</p>
            </div>
          </div>

          <div className="inputGroup">
            <label>User ID</label>

            <select
              value={selectedUserId}
              onChange={handleUserChange}
              disabled={!selectedBankId || loadingUsers}
            >
              <option value="">
                {!selectedBankId
                  ? "Select bank first"
                  : loadingUsers
                  ? "Loading users..."
                  : "Select user"}
              </option>

              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.user_code} - {user.full_name}
                </option>
              ))}
            </select>
          </div>

          {selectedUser && (
            <div className="infoBox blueBox">
              <span>Selected User</span>
              <h4>{selectedUser.full_name}</h4>
              <p>{selectedUser.user_code}</p>
              <small>
                Balance ₹{Number(selectedUser.balance).toLocaleString()}
              </small>
            </div>
          )}
        </div>
      </section>

      <section className="dashboardTab">
        {!selectedData && !loadingDetails && (
          <div className="emptyState">
            <div className="emptyIcon">🏦</div>
            <h2>User Details Preview</h2>
            <p>Select a bank and user to open customer details here.</p>
          </div>
        )}

        {loadingDetails && (
          <div className="emptyState">
            <div className="loader"></div>
            <h2>Loading customer dashboard...</h2>
          </div>
        )}

        {selectedData && !loadingDetails && (
          <>
            <div className="customerHero">
              <div className="customerAvatar">
                {selectedData.user.full_name?.charAt(0)}
              </div>

              <div className="customerInfo">
                <span>Customer Profile</span>
                <h2>{selectedData.user.full_name}</h2>
                <p>{selectedData.user.user_code}</p>
              </div>

              <div className="balanceCard">
                <span>Available Balance</span>
                <strong>
                  ₹{Number(selectedData.user.balance).toLocaleString()}
                </strong>
              </div>
            </div>

            <div className="summaryGrid">
              <div className="summaryCard">
                <span>Bank</span>
                <h3>{selectedData.user.bank_name}</h3>
              </div>

              <div className="summaryCard">
                <span>Account Type</span>
                <h3>{selectedData.user.account_type}</h3>
              </div>

              <div className="summaryCard">
                <span>Total Transactions</span>
                <h3>{selectedData.transactions.length}</h3>
              </div>
            </div>

            <div className="detailsGrid">
              <div className="profilePanel">
                <div className="panelHeader">
                  <h3>Account Information</h3>
                  <span>Verified</span>
                </div>

                <div className="infoGrid">
                  <div>
                    <span>Branch</span>
                    <strong>{selectedData.user.branch}</strong>
                  </div>

                  <div>
                    <span>IFSC</span>
                    <strong>{selectedData.user.ifsc}</strong>
                  </div>

                  <div>
                    <span>Account Number</span>
                    <strong>{selectedData.user.account_number}</strong>
                  </div>

                  <div>
                    <span>Phone</span>
                    <strong>{selectedData.user.phone}</strong>
                  </div>

                  <div className="wide">
                    <span>Email</span>
                    <strong>{selectedData.user.email}</strong>
                  </div>
                </div>
              </div>

              <div className="transactionPanel">
                <div className="panelHeader">
                  <h3>Recent Transactions</h3>
                  <span>{selectedData.transactions.length}</span>
                </div>

                <div className="transactionList">
                  {selectedData.transactions.map((transaction) => (
                    <div className="transactionItem" key={transaction.id}>
                      <div className="transactionMeta">
                        <div
                          className={
                            transaction.type === "Credit"
                              ? "transactionIcon creditIcon"
                              : "transactionIcon debitIcon"
                          }
                        >
                          {transaction.type === "Credit" ? "+" : "-"}
                        </div>

                        <div>
                          <h4>{transaction.description}</h4>
                          <p>
                            {new Date(
                              transaction.transaction_date
                            ).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <strong
                        className={
                          transaction.type === "Credit"
                            ? "creditText"
                            : "debitText"
                        }
                      >
                        {transaction.type === "Credit" ? "+" : "-"}₹
                        {Number(transaction.amount).toLocaleString()}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

export default App;
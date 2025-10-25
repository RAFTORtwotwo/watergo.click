/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect, useContext, createContext, useRef, useMemo } from "react";
import { createRoot } from "react-dom/client";
import { GoogleGenAI, Type } from "@google/genai";

// --- INTERNATIONALIZATION (i1n) CONTEXT --- //
const translations = {
  en: {
    // General
    logout: "Logout",
    delete: "Delete",
    cancel: "Cancel",
    confirmDelete: "Confirm Delete",
    block: "Block",
    unblock: "Unblock",
    confirmBlock: "Confirm Block Action",
    downloadAsPDF: "Download as PDF",
    downloadMonthlyReport: "Download Monthly Report (PDF)",
    saveChanges: "Save Changes",
    noDataAvailable: "No data available.",
    noResultsFound: "No results found.",

    // Login
    adminLogin: "Admin Login",
    distributorLogin: "Distributor Login",
    customerLogin: "Customer Login",
    email: "Email",
    distributorId: "Distributor ID",
    phoneNumber: "Phone Number",
    password: "Password",
    login: "Login",
    adminOnlyLogin: "Access denied. Only registered admins can log in.",
    accountBlockedError: "Your account has been blocked. Please contact the platform administrator.",
    // Admin Dashboard
    adminDashboard: "Admin Dashboard",
    platformOverview: "Platform Overview",
    totalDistributors: "Total Distributors",
    totalCustomers: "Total Customers",
    bottlesSold: "Bottles Sold",
    platformRevenue: "Platform Revenue (₹)",
    distributorNetwork: "Distributor Network",
    addDistributor: "Add Distributor",
    uploadPaymentQRCode: "Upload Payment QR Code (Optional)",
    name: "Name",
    phone: "Phone",
    price: "Price (₹)",
    distributorSeller: "Distributor / Seller",
    contactInfo: "Contact Info",
    performance: "Performance",
    actions: "Actions",
    viewCustomers: "View Customers",
    customersOf: "Customers of",
    searchCustomers: "Search customers...",
    noCustomersFound: "No customers found.",
    platformReports: "Platform Reports",
    reportType: "Report Type",
    daily: "Daily",
    monthly: "Monthly",
    generateReport: "Generate Report",
    startDate: "Start Date",
    endDate: "End Date",
    status: "Status",
    blocked: "Blocked",
    active: "Active",
    platformCommissionPerBottle: "Platform Commission per Bottle (₹)",
    searchByDistributorId: "Search by Distributor ID...",
    noDistributorsFound: "No distributors found for",

    // Distributor Dashboard
    distributorDashboard: "Distributor Dashboard",
    operationalOverview: "Operational Overview",
    activeCustomers: "Active Customers",
    incomingOrders: "Incoming Orders",
    dailyRevenue: "Daily Revenue (₹)",
    orderManagement: "Order Management",
    customerManagement: "Customer Management",
    sellerManagement: "Seller Management",
    stockAndPayments: "Stock & Payments",
    orderId: "Order ID",
    customer: "Customer",
    quantity: "Quantity",
    pending: "Pending",
    fulfilled: "Fulfilled",
    rejected: "Rejected",
    accept: "Accept",
    reject: "Reject",
    generateTotalInvoice: "Generate Total Invoice (AI)",
    invoiceTitle: "AI Generated Invoice",
    invoiceLoading: "Generating your invoice using Gemini AI...",
    close: "Close",
    download: "Download",
    myCustomers: "My Customers",
    seller: "Seller",
    sellerDailyPerformance: "Seller Daily Performance",
    bottles: "bottles",
    noSellers: "No sellers assigned.",
    addNewCustomer: "Add New Customer",
    addCustomer: "Add Customer",
    customerName: "Customer Name",
    customerPhone: "Customer Phone",
    pricePerBottle: "Price per Bottle (₹)",
    assignToSeller: "Assign to Seller",
    selectSeller: "Select a Seller",
    noSellersToAddCustomer: "You must have at least one seller to add a customer.",
    customerAddedSuccessfully: "Customer added successfully!",
    addNewSeller: "Add New Seller",
    sellerName: "Seller Name",
    addSeller: "Add Seller",
    sellerAddedSuccessfully: "Seller added successfully!",
    purchasePricePerBottle: "Purchase Price per Bottle (₹)",
    baseCostPerBottle: "Base Cost per Bottle (₹)",
    stockManagement: "Stock Management",
    currentStock: "Current Stock",
    addStock: "Add Stock",
    bottlesToAdd: "Bottles to Add",
    updateStock: "Update Stock",
    insufficientStock: "Insufficient stock to fulfill this order. Please update your stock level.",
    stockUpdatedSuccessfully: "Stock updated successfully!",
    platformPayments: "Platform Payments",
    scanToPay: "Scan this QR code with your payment app to settle platform fees.",
    financials: "Financials",
    purchases: "Purchases",
    expenses: "Expenses",
    hrManagement: "HR Management",
    businessManagement: "Business Management",
    employees: "Employees",
    salarySheet: "Salary Sheet",
    attendance: "Attendance",
    addNewPurchase: "Add New Purchase",
    supplierName: "Supplier Name",
    date: "Date",
    totalCost: "Total Cost",
    addNewExpense: "Add New Expense",
    category: "Category",
    amount: "Amount",
    description: "Description",
    addNewEmployee: "Add New Employee",
    employeeName: "Employee Name",
    role: "Role",
    salary: "Salary (₹)",
    dailyRate: "Daily Rate (₹)",
    employee: "Employee",
    baseSalary: "Base Salary",
    markAsPaid: "Mark as Paid",
    paid: "Paid",
    unpaid: "Unpaid",
    selectMonth: "Select Month",
    inTime: "In Time",
    outTime: "Out Time",
    notes: "Notes",
    customersAndSellers: "Customers & Sellers",
    daysPresent: "Days Present",
    basePay: "Base Pay",
    incentive: "Incentive",
    overtime: "Overtime",
    totalPay: "Total Pay",
    downloadSlip: "Download Slip",
    downloadMonthlySummary: "Download Monthly Summary (PDF)",
    searchPlaceholder: "Search by ID, name, order...",
    // FIX: Add missing translation keys for Customer Dashboard
    // Customer Dashboard
    welcomeCustomer: "Welcome,",
    yourPrice: "Your Price per Bottle",
    assignedSeller: "Your Assigned Seller",
    placeNewOrder: "Place New Order",
    placeOrder: "Place Order",
    orderHistory: "Order History",
    orderDate: "Order Date",
    totalPrice: "Total Price",
    noOrders: "You have no past orders.",
    orderPlacedSuccessfully: "Order placed successfully!",
  },
  hi: { /* Hindi Translations */ },
  bn: { /* Bangla Translations */ },
};

const LanguageContext = createContext({
  language: "en",
  setLanguage: (lang: string) => {},
  t: (key: keyof typeof translations.en) => translations.en[key],
});

const LanguageProvider = ({ children }: React.PropsWithChildren) => {
  const [language, setLanguage] = useState("en");
  const t = (key: keyof typeof translations.en) => translations[language]?.[key] || translations.en[key];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// --- GEMINI API SERVICE --- //
let ai;
try {
  ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
} catch (error)
{
  console.error("Failed to initialize GoogleGenAI:", error);
}

// A new function to generate invoices client-side for speed.
const generateInvoiceLocally = (distributor, orders, seller = null, userRole = 'distributor', allData = null) => {
  const asciiLogo = `
//=================================\\\\
||           waterGo           ||
\\\\=================================//
`;

  const fulfilledOrders = orders.filter(o => o.status === 'Fulfilled');
  if (fulfilledOrders.length === 0) {
    return "No fulfilled orders to generate an invoice for.";
  }

  const distributorName = distributor?.name;
  const commissionRate = distributor?.commissionPerBottle ?? 0.80;
  const today = new Date().toLocaleDateString('en-IN');

  // Helper functions for formatting
  const pad = (str, len, align = 'left', char = ' ') => {
    str = String(str);
    return align === 'right' ? str.padStart(len, char) : str.padEnd(len, char);
  };
  const formatCurrency = (num) => `₹${Number(num).toFixed(2)}`;
  const truncate = (str, len) => {
    str = String(str);
    return str.length > len ? str.substring(0, len - 3) + '...' : str;
  };


  // Template for: userRole === 'admin'
  if (userRole === 'admin') {
    let orderRows = fulfilledOrders.map(o => {
        const orderId = pad(o.id, 10);
        const customerName = pad(truncate(o.customer.name, 22), 22);
        const qty = pad(o.quantity, 3, 'right');
        const unitPrice = pad(formatCurrency(o.pricePerBottle), 10, 'right');
        const lineTotal = pad(formatCurrency(o.quantity * o.pricePerBottle), 10, 'right');
        return `| ${orderId} | ${customerName} | ${qty} | ${unitPrice} | ${lineTotal} |`;
    }).join('\n');

    const totalBottles = fulfilledOrders.reduce((sum, o) => sum + o.quantity, 0);
    const totalRevenue = fulfilledOrders.reduce((sum, o) => sum + (o.quantity * o.pricePerBottle), 0);
    const commissionDue = totalBottles * commissionRate;

    return `
${asciiLogo}
======================================================================
                       waterGo - SALES SUMMARY
======================================================================

DISTRIBUTOR : ${distributorName}
DATE        : ${today}

----------------------------------------------------------------------
| ORDER ID   | CUSTOMER NAME          | QTY | UNIT PRICE | LINE TOTAL |
|------------|------------------------|-----|------------|------------|
${orderRows}
----------------------------------------------------------------------

SUMMARY
---------------------
Total Bottles Sold      : ${totalBottles}
Total Sales Revenue     : ${formatCurrency(totalRevenue)}

PLATFORM FEES
---------------------
Platform Commission Due : ${formatCurrency(commissionDue)}

======================= END OF SUMMARY ===============================
    `.trim();
  }

  // Distributor's perspective
  // Template for: Specific Seller Invoice
  if (seller) {
    let saleRows = fulfilledOrders.map(o => {
        const customerName = pad(truncate(o.customer.name, 22), 22);
        const qty = pad(o.quantity, 3, 'right');
        const salePrice = pad(formatCurrency(o.pricePerBottle), 10, 'right');
        const lineTotal = pad(formatCurrency(o.quantity * o.pricePerBottle), 10, 'right');
        return `| ${customerName} | ${qty} | ${salePrice} | ${lineTotal} |`;
    }).join('\n');
    
    const totalBottles = fulfilledOrders.reduce((sum, o) => sum + o.quantity, 0);
    const totalRevenue = fulfilledOrders.reduce((sum, o) => sum + (o.quantity * o.pricePerBottle), 0);
    const costOfGoods = totalBottles * seller.purchasePricePerBottle;
    const grossProfit = totalRevenue - costOfGoods;

    return `
${asciiLogo}
====================================================================
                            SELLER DAILY SALES SUMMARY
====================================================================

DISTRIBUTOR : ${distributorName}
SELLER      : ${seller.name}
DATE        : ${today}

--------------------------------------------------------------------
                               SALES TO CUSTOMERS
--------------------------------------------------------------------
| CUSTOMER NAME          | QTY | SALE PRICE | LINE TOTAL |
|------------------------|-----|------------|------------|
${saleRows}
--------------------------------------------------------------------
                               PERFORMANCE SUMMARY
--------------------------------------------------------------------

Total Bottles Sold                 : ${totalBottles}
Total Revenue from Customers       : ${formatCurrency(totalRevenue)}

Total Cost of Goods (@${formatCurrency(seller.purchasePricePerBottle)}) : ${formatCurrency(costOfGoods)}
--------------------------------------------------------------------
Seller's Gross Profit              : ${formatCurrency(grossProfit)}
====================================================================
    `.trim();
  }
  
  // Template for: Distributor Total Invoice
  else {
    const invoiceId = `INV-${distributorName.substring(0,4).toUpperCase().replace(/\s/g, '')}-${Date.now().toString().slice(-6)}`;
    
    let orderRows = fulfilledOrders.map(o => {
        const sellerInfo = allData?.sellers?.find(s => s.id === o.customer?.sellerId);
        const orderId = pad(o.id, 10);
        const sellerName = pad(truncate(sellerInfo ? sellerInfo.name : 'N/A', 16), 16);
        const customerName = pad(truncate(o.customer.name, 18), 18);
        const qty = pad(o.quantity, 4, 'right');
        const sellerBuy = pad(formatCurrency(sellerInfo ? sellerInfo.purchasePricePerBottle : 0), 12, 'right');
        const custSell = pad(formatCurrency(o.pricePerBottle), 12, 'right');
        const lineTotal = pad(formatCurrency(o.quantity * o.pricePerBottle), 12, 'right');
        return `| ${orderId} | ${sellerName} | ${customerName} | ${qty} | ${sellerBuy} | ${custSell} | ${lineTotal} |`;
    }).join('\n');
    
    const totalBottles = fulfilledOrders.reduce((sum, o) => sum + o.quantity, 0);
    const revenueFromSellers = fulfilledOrders.reduce((sum, o) => {
        const sellerInfo = allData?.sellers?.find(s => s.id === o.customer?.sellerId);
        return sum + (o.quantity * (sellerInfo ? sellerInfo.purchasePricePerBottle : 0));
    }, 0);
    const grossRevenue = fulfilledOrders.reduce((sum, o) => sum + (o.quantity * o.pricePerBottle), 0);
    const commissionDue = totalBottles * commissionRate;

    return `
${asciiLogo}
======================================================================================================
                                                    SALES INVOICE
======================================================================================================

DISTRIBUTOR : ${distributorName}
INVOICE #   : ${invoiceId}
DATE        : ${today}

------------------------------------------------------------------------------------------------------
                                                       LINE ITEMS
------------------------------------------------------------------------------------------------------
| ORDER ID   | SELLER NAME      | CUSTOMER NAME      | QTY  | SELLER BUY   | CUST. SELL   | LINE TOTAL   |
|------------|------------------|--------------------|------|--------------|--------------|--------------|
${orderRows}
------------------------------------------------------------------------------------------------------
                                                         SUMMARY
------------------------------------------------------------------------------------------------------

Total Bottles Sold                  : ${totalBottles}
Total Revenue (from Sellers)        : ${formatCurrency(revenueFromSellers)}
Total Customer-Facing Sales (Gross) : ${formatCurrency(grossRevenue)}

------------------------------------------------------------------------------------------------------
                                                      PLATFORM FEES
------------------------------------------------------------------------------------------------------

Platform Commission Due (@${formatCurrency(commissionRate)}/bottle): ${formatCurrency(commissionDue)}

======================================================================================================
                                                Thank you for your business!
======================================================================================================
    `.trim();
  }
};


const generateInvoiceWithGemini = async (distributor, orders, seller = null, userRole = 'distributor', allData = null, timeframe = 'daily') => {
  if (!ai) {
    throw new Error("Gemini AI SDK not initialized. Please check your API key.");
  }
  const distributorName = distributor?.name;
  const commissionRate = distributor?.commissionPerBottle ?? 0.80;

  const asciiLogo = `
//=================================\\\\
||           waterGo           ||
\\\\=================================//
`;

  const fulfilledOrders = orders.filter(o => o.status === 'Fulfilled');
  if (fulfilledOrders.length === 0) {
    return "No fulfilled orders to generate an invoice for.";
  }
  
  let prompt = '';

  if (userRole === 'admin') {
    const totalBottles = fulfilledOrders.reduce((sum, o) => sum + o.quantity, 0);
    const totalRevenue = fulfilledOrders.reduce((sum, o) => sum + (o.quantity * o.pricePerBottle), 0);
    const commissionDue = totalBottles * commissionRate;

    prompt = `
      ${asciiLogo}
      
      Generate a professional daily sales summary for a water bottle distributor from the platform admin's perspective.
      Use Indian Rupee (₹) as the currency symbol. The output must be plain text, formatted to look like a professional business document using monospaced characters.

      **Data:**
      - Platform Name: waterGo
      - Distributor: ${distributorName}
      - Date: ${new Date().toLocaleDateString('en-IN')}
      - Fulfilled Orders: ${JSON.stringify(fulfilledOrders.map(o => ({ orderId: o.id, customerName: o.customer.name, quantity: o.quantity, unitPrice: o.pricePerBottle, total: o.quantity * o.pricePerBottle })))}
      
      **Summary (Pre-calculated):**
      - Total Bottles Sold: ${totalBottles}
      - Total Sales Revenue: ₹${totalRevenue.toFixed(2)}
      - Platform Commission Due: ₹${commissionDue.toFixed(2)} (at ₹${commissionRate.toFixed(2)} per bottle)

      **Instructions:**
      Format the output EXACTLY as follows, using the pre-calculated summary values. Use spaces for alignment to create a clean, table-like structure. Do not use markdown characters like \` or \`\`\`.

      ======================================================================
                         waterGo - SALES SUMMARY
      ======================================================================
      
      DISTRIBUTOR : ${distributorName}
      DATE        : ${new Date().toLocaleDateString('en-IN')}

      ----------------------------------------------------------------------
      | ORDER ID   | CUSTOMER NAME          | QTY | UNIT PRICE | LINE TOTAL |
      |------------|------------------------|-----|------------|------------|
      [For each order, generate a row like this, ensuring alignment:]
      | ORD-XXXX   | Example Customer Name  | 100 | ₹XX.XX      | ₹XXXX.XX   |
      
      ----------------------------------------------------------------------
      
      SUMMARY
      ---------------------
      Total Bottles Sold      : ${totalBottles}
      Total Sales Revenue     : ₹${totalRevenue.toFixed(2)}

      PLATFORM FEES
      ---------------------
      Platform Commission Due : ₹${commissionDue.toFixed(2)}

      ======================= END OF SUMMARY ===============================
      
      **Formatting Rules:**
      - Customer Name column should be truncated and padded to 22 characters.
      - Order ID column should be padded to 10 characters.
      - Qty column should be padded to 3 characters.
      - Unit Price column should be right-aligned and padded to 10 characters.
      - Line Total column should be right-aligned and padded to 10 characters.
      - All monetary values must be prefixed with '₹' and have two decimal places.

      Do not add any conversational text. Generate only the report content.
    `;

  } else if (userRole === 'platform_admin') {
     const ordersWithFullCustomerData = fulfilledOrders.map(order => {
        const customer = allData.customers.find(c => c.id === order.customer.id);
        const seller = customer ? allData.sellers.find(s => s.id === customer.sellerId) : null;
        const distributor = seller ? allData.distributors.find(d => d.id === seller.distributorId) : null;
        return { ...order, customer, seller, distributor };
    }).filter(o => o.customer && o.seller && o.distributor);

    // Pre-calculations
    const totalBottlesSold = ordersWithFullCustomerData.reduce((sum, o) => sum + o.quantity, 0);
    const totalGrossRevenue = ordersWithFullCustomerData.reduce((sum, o) => sum + (o.quantity * o.pricePerBottle), 0);
    const totalPlatformCommission = ordersWithFullCustomerData.reduce((sum, o) => sum + (o.quantity * o.distributor.commissionPerBottle), 0);
    const totalSellerProfit = ordersWithFullCustomerData.reduce((sum, o) => sum + (o.quantity * (o.pricePerBottle - o.seller.purchasePricePerBottle)), 0);


    prompt = `
      ${asciiLogo}

      Generate a comprehensive financial report for the 'waterGo' platform for the specified period.
      Use Indian Rupee (₹). The output must be plain text formatted for a monospaced display.

      **Data:**
      - Report Period: ${timeframe}
      - Report Date: ${new Date().toLocaleDateString('en-IN')}
      - Fulfilled Orders: ${JSON.stringify(ordersWithFullCustomerData.map(o => ({ orderId: o.id, quantity: o.quantity, salePrice: o.pricePerBottle, customerName: o.customer.name, sellerId: o.seller.id, distributorId: o.distributor.id })))}
      - Distributors: ${JSON.stringify(allData.distributors, ['id', 'name', 'commissionPerBottle'])}
      - Sellers: ${JSON.stringify(allData.sellers, ['id', 'name', 'distributorId', 'purchasePricePerBottle'])}
      
      **Overall Summary (Pre-calculated):**
      - Total Bottles Sold: ${totalBottlesSold}
      - Total Gross Revenue (from Customers): ₹${totalGrossRevenue.toFixed(2)}
      - Total Platform Commission (Profit): ₹${totalPlatformCommission.toFixed(2)}
      - Total Seller Profit: ₹${totalSellerProfit.toFixed(2)}


      **Instructions:**
      Structure the report EXACTLY as follows, using the pre-calculated summary values and the detailed data provided. Use spaces for alignment. All monetary values must have two decimal places.

      ############################################################################
                    waterGo - PLATFORM FINANCIAL REPORT
      ############################################################################
      
      REPORT DATE : ${new Date().toLocaleDateString('en-IN')}
      PERIOD      : ${timeframe.toUpperCase()}

      ============================================================================
                              OVERALL PLATFORM PERFORMANCE
      ============================================================================
      
      Total Bottles Sold                 : ${totalBottlesSold}
      Total Gross Revenue (from Customers) : ₹${totalGrossRevenue.toFixed(2)}
      Total Platform Commission (Profit)   : ₹${totalPlatformCommission.toFixed(2)}
      Total Seller Profit                  : ₹${totalSellerProfit.toFixed(2)}
      
      ============================================================================
                           DETAILED BREAKDOWN BY DISTRIBUTOR
      ============================================================================
      
      [For each distributor in the data, create a section like this:]
      ----------------------------------------------------------------------------
      DISTRIBUTOR: [Distributor Name] (ID: [Distributor ID])
      ----------------------------------------------------------------------------
      
      Distributor-level Summary:
        - Bottles Sold        : [Calculate for this distributor from the orders data]
        - Platform Commission : ₹[Calculate for this distributor using their specific commission rate]

      Sellers under [Distributor Name]:
      
      [For each seller under this distributor who made a sale, create a sub-section:]
      
        ------------------------------------------------
        SELLER: [Seller Name] (ID: [Seller ID])
        
        Performance:
          - Bottles Sold              : [Calculate]
          - Revenue from Customers    : ₹[Calculate]
          - Cost of Goods (@₹[purchasePricePerBottle]/bottle) : ₹[Calculate]
          - Seller's Gross Profit     : ₹[Calculate]
        
        Fulfilled Orders:
          [List all fulfilled orders for this seller in a clean format:]
          - Order [ID]: [Customer Name] | Qty: [X] @ ₹[Y] | Total: ₹[Z]
        ------------------------------------------------

      [End of distributor section. Add a separator before the next one.]
      ############################################################################
      
      =========================== END OF REPORT ==================================

      Do not add any conversational text. Generate only the report content.
    `;
  } else { // Distributor's perspective
      if (seller) {
        const totalBottles = fulfilledOrders.reduce((sum, o) => sum + o.quantity, 0);
        const totalRevenue = fulfilledOrders.reduce((sum, o) => sum + (o.quantity * o.pricePerBottle), 0);
        const costOfGoods = totalBottles * seller.purchasePricePerBottle;
        const grossProfit = totalRevenue - costOfGoods;

         prompt = `
            ${asciiLogo}

            Generate a professional daily sales summary for a seller from their distributor's perspective.
            Use Indian Rupee (₹). The output must be plain text formatted for a monospaced display.

            **Data:**
            - Distributor Name: ${distributorName}
            - Seller Name: ${seller.name}
            - Date: ${new Date().toLocaleDateString('en-IN')}
            - Fulfilled Sales to Customers: ${JSON.stringify(fulfilledOrders.map(o => ({ customerName: o.customer.name, quantity: o.quantity, salePrice: o.pricePerBottle, lineTotal: o.quantity * o.pricePerBottle })))}

            **Summary (Pre-calculated):**
            - Total Bottles Sold: ${totalBottles}
            - Total Revenue from Customers: ₹${totalRevenue.toFixed(2)}
            - Total Cost of Goods (@₹${seller.purchasePricePerBottle.toFixed(2)}): ₹${costOfGoods.toFixed(2)}
            - Seller's Gross Profit: ₹${grossProfit.toFixed(2)}

            **Instructions:**
            Format the output EXACTLY as follows using the pre-calculated summary values. Use spaces for alignment.

            ====================================================================
                              SELLER DAILY SALES SUMMARY
            ====================================================================
            
            DISTRIBUTOR : ${distributorName}
            SELLER      : ${seller.name}
            DATE        : ${new Date().toLocaleDateString('en-IN')}

            --------------------------------------------------------------------
                                 SALES TO CUSTOMERS
            --------------------------------------------------------------------
            | CUSTOMER NAME          | QTY | SALE PRICE | LINE TOTAL |
            |------------------------|-----|------------|------------|
            [For each sale, generate a row like this, ensuring alignment:]
            | Example Customer       | 50  | ₹25.00     | ₹1250.00   |

            --------------------------------------------------------------------
                                 PERFORMANCE SUMMARY
            --------------------------------------------------------------------
            
            Total Bottles Sold                 : ${totalBottles}
            Total Revenue from Customers       : ₹${totalRevenue.toFixed(2)}
            
            Total Cost of Goods (@₹${seller.purchasePricePerBottle.toFixed(2)}) : ₹${costOfGoods.toFixed(2)}
            --------------------------------------------------------------------
            Seller's Gross Profit              : ₹${grossProfit.toFixed(2)}
            ====================================================================
            
            **Formatting Rules:**
            - Customer Name column should be padded to 22 characters.
            - Qty column should be padded to 3 characters.
            - Sale Price column should be right-aligned and padded to 10 characters.
            - Line Total column should be right-aligned and padded to 10 characters.
            - All monetary values must have two decimal places.

            Do not add any conversational text. Generate only the summary content.
          `;

      } else {
        const invoiceId = `INV-${distributorName.substring(0,4).toUpperCase().replace(/\s/g, '')}-${Date.now().toString().slice(-6)}`;
        
        const ordersWithSellerData = fulfilledOrders.map(order => {
            const sellerInfo = allData?.sellers?.find(s => s.id === order.customer?.sellerId);
            return {
                orderId: order.id, customerName: order.customer.name, sellerName: sellerInfo ? sellerInfo.name : 'N/A',
                quantity: order.quantity, sellerBuyingPrice: sellerInfo ? sellerInfo.purchasePricePerBottle : 0,
                customerSellingPrice: order.pricePerBottle, lineTotal: order.quantity * order.pricePerBottle
            };
        });

        // Pre-calculations for total invoice
        const totalBottles = ordersWithSellerData.reduce((sum, o) => sum + o.quantity, 0);
        const revenueFromSellers = ordersWithSellerData.reduce((sum, o) => sum + (o.quantity * o.sellerBuyingPrice), 0);
        const grossRevenue = ordersWithSellerData.reduce((sum, o) => sum + o.lineTotal, 0);
        const commissionDue = totalBottles * commissionRate;

        prompt = `
          ${asciiLogo}

          Generate a professional daily sales invoice for a water bottle distributor. This invoice should provide a detailed breakdown of sales by seller and also detail the platform commission owed.
          Use Indian Rupee (₹). The output must be plain text formatted for a monospaced display with disciplined column alignment.

          **Data:**
          - Distributor Name: ${distributorName}
          - Invoice ID: ${invoiceId}
          - Date: ${new Date().toLocaleDateString('en-IN')}
          - Fulfilled Orders: ${JSON.stringify(ordersWithSellerData)}
          
          **Summary (Pre-calculated):**
          - Total Bottles Sold: ${totalBottles}
          - Total Revenue (from Sellers): ₹${revenueFromSellers.toFixed(2)}
          - Total Customer-Facing Sales (Gross): ₹${grossRevenue.toFixed(2)}
          - Platform Commission Due (@₹${commissionRate.toFixed(2)}/bottle): ₹${commissionDue.toFixed(2)}

          **Instructions:**
          Format the output EXACTLY as a professional invoice, using the pre-calculated summary values. Use spaces for alignment.
          The line items should be broken down showing which seller made the sale, the price they bought it for from the distributor, and the price they sold it for to the customer.

          ======================================================================================================
                                                      SALES INVOICE
          ======================================================================================================
          
          DISTRIBUTOR : ${distributorName}
          INVOICE #   : ${invoiceId}
          DATE        : ${new Date().toLocaleDateString('en-IN')}

          ------------------------------------------------------------------------------------------------------
                                                         LINE ITEMS
          ------------------------------------------------------------------------------------------------------
          | ORDER ID   | SELLER NAME      | CUSTOMER NAME      | QTY  | SELLER BUY   | CUST. SELL   | LINE TOTAL   |
          |------------|------------------|--------------------|------|--------------|--------------|--------------|
          [For each order, generate a row like this, ensuring alignment:]
          | ORD-XXXX   | Example Seller   | Example Customer   |   50 |    ₹10.00    |    ₹25.00    |   ₹1250.00   |

          ------------------------------------------------------------------------------------------------------
                                                           SUMMARY
          ------------------------------------------------------------------------------------------------------
          
          Total Bottles Sold                  : ${totalBottles}
          Total Revenue (from Sellers)        : ₹${revenueFromSellers.toFixed(2)}
          Total Customer-Facing Sales (Gross) : ₹${grossRevenue.toFixed(2)}
          
          ------------------------------------------------------------------------------------------------------
                                                        PLATFORM FEES
          ------------------------------------------------------------------------------------------------------
          
          Platform Commission Due (@₹${commissionRate.toFixed(2)}/bottle): ₹${commissionDue.toFixed(2)}
          
          ======================================================================================================
                                                  Thank you for your business!
          ======================================================================================================
          
          **Formatting Rules:**
          - ORDER ID column should be padded to 10 characters.
          - SELLER NAME column should be padded to 16 characters.
          - CUSTOMER NAME column should be padded to 18 characters.
          - QTY column should be right-aligned and padded to 4 characters.
          - SELLER BUY column (seller buying price) should be right-aligned and padded to 12 characters.
          - CUST. SELL column (customer selling price) should be right-aligned and padded to 12 characters.
          - LINE TOTAL column should be right-aligned and padded to 12 characters.
          - All monetary values must have two decimal places.

          Do not add any conversational text. Generate only the invoice content.
        `;
      }
  }
  
  const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
  });
  
  return response.text;
};

const getAIResponseForQuery = async (query, dataContext) => {
  if (!ai) {
    throw new Error("Gemini AI SDK not initialized.");
  }
  // Summarize data to keep prompt size manageable
  const systemInstruction = `
    You are an AI data analyst for 'waterGo', a water bottle distribution platform. 
    Your task is to answer questions based on the following JSON data summary. 
    Provide clear, concise answers. You can format your answers with markdown for readability (e.g., lists, tables, bold text). If a question cannot be answered with the given data, say so. Do not invent information.

    Business Logic:
    - The platform (admin) earns a commission for every bottle sold. This commission rate varies per distributor and is stored in the 'commissionPerBottle' property.

    DATA CONTEXT:
    Distributors: ${JSON.stringify(dataContext.distributors, ['id', 'name', 'region', 'tier', 'bottlesSold', 'status', 'commissionPerBottle'])}
    Sellers: ${JSON.stringify(dataContext.sellers, ['id', 'name', 'distributorId'])}
    Customers (sample): ${JSON.stringify(dataContext.customers.slice(0, 10), ['id', 'name', 'sellerId', 'pricePerBottle'])}
    Total Customers: ${dataContext.customers.length}
    Total Orders: ${dataContext.allOrders.length}
    A few recent orders (for structure reference): ${JSON.stringify(dataContext.allOrders.slice(0, 5), ['id', 'quantity', 'status', 'pricePerBottle'])}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: query,
    config: {
      systemInstruction: systemInstruction,
    },
  });

  return response.text;
};

const downloadAsPdf = (title, tableId) => {
    const tableEl = document.getElementById(tableId);
    if (!tableEl) {
        console.error("Table element not found for PDF generation.");
        return;
    }

    const tableHTML = tableEl.outerHTML;

    const printableContent = `
        <html>
            <head>
                <title>${title}</title>
                <style>
                    body { font-family: 'PT Sans', sans-serif; }
                    table { width: 100%; border-collapse: collapse; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    th { background-color: #f2f2f2; }
                    h2 { font-family: 'Poppins', sans-serif; }
                </style>
            </head>
            <body>
                <h2>${title}</h2>
                ${tableHTML}
            </body>
        </html>`;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(printableContent);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
};


// --- UI COMPONENTS --- //

const Logo = () => (
    <svg className="logo-svg" viewBox="0 0 245 40" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary-hsl))', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: 'hsl(215, 60%, 40%)', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <path 
        className="logo-drop" 
        d="M20 40C20 40 40 30 40 20C40 10 30 0 20 0C10 0 0 10 0 20C0 30 20 40 20 40Z" 
        fill="url(#logoGradient)" 
      />
      <path 
        className="logo-connect" 
        d="M13 18 a 8 8 0 0 1 14 0 M10 23 a 14 14 0 0 1 20 0" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
      />
      <text 
        className="logo-text" 
        x="50" 
        y="28" 
        fontFamily="Poppins, sans-serif" 
        fontSize="24" 
        fontWeight="700" 
        fill="hsl(var(--foreground-hsl))"
      >
        waterGo
      </text>
    </svg>
);

const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => onFinish(), 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);
  
  return (
    <div className="splash-screen">
      <div className="logo">
        <Logo />
      </div>
    </div>
  );
};

const LoginPage = ({ onLogin }) => {
  const { t } = useContext(LanguageContext);
  const [activeTab, setActiveTab] = useState('distributor'); // 'distributor', 'customer', or 'admin'

  const handleLoginSubmit = (e, role) => {
    e.preventDefault();
    const id = e.target.elements.id.value;
    if (!onLogin({ role, id })) {
      if (role !== 'distributor') { // Custom message for distributors is handled in `onLogin`
        alert(
          role === 'admin' ? t('adminOnlyLogin') 
          : "Invalid phone number!"
        );
      }
    }
  };

  const renderFormContent = () => {
    if (activeTab === 'distributor') {
      return (
        <form key="distributor" className="login-form" onSubmit={(e) => handleLoginSubmit(e, 'distributor')}>
          <div className="form-group">
            <label htmlFor="distributorInput">{t('distributorId')}</label>
            <input type="text" id="distributorInput" name="id" className="input" placeholder="e.g., DIST-000001" required />
          </div>
          <button type="submit" className="btn btn-primary btn-full">{t('login')}</button>
        </form>
      );
    }
    if (activeTab === 'customer') {
      return (
        <form key="customer" className="login-form" onSubmit={(e) => handleLoginSubmit(e, 'customer')}>
          <div className="form-group">
            <label htmlFor="customerInput">{t('phoneNumber')}</label>
            <input type="tel" id="customerInput" name="id" className="input" placeholder="e.g., 9876543210" required />
          </div>
          <button type="submit" className="btn btn-primary btn-full">{t('login')}</button>
        </form>
      );
    }
    if (activeTab === 'admin') {
      return (
        <form key="admin" className="login-form" onSubmit={(e) => handleLoginSubmit(e, 'admin')}>
          <div className="form-group">
            <label htmlFor="adminInput">{t('email')}</label>
            <input type="email" id="adminInput" name="id" className="input" placeholder="admin@example.com" required />
          </div>
          <button type="submit" className="btn btn-primary btn-full">{t('login')}</button>
        </form>
      );
    }
    return null;
  };

  return (
    <div className="landing-page-container">
      <div className="landing-hero">
        <div className="landing-hero-bg">
            {[...Array(10)].map((_, i) => <div key={i}></div>)}
        </div>
      </div>

      <div className="landing-content-wrapper">
        <div className="landing-hero-content">
          <div className="logo">
             <Logo />
          </div>
          <h1>Connecting the flow of your water supply chain.</h1>
          <p>Intelligent logistics and management for water distributors, sellers, and customers.</p>
        </div>
        <div className="login-form-container">
          <div className="login-tabs" role="tablist">
            <button
              role="tab"
              aria-selected={activeTab === 'distributor'}
              className={activeTab === 'distributor' ? 'active' : ''}
              onClick={() => setActiveTab('distributor')}
            >
              {t('distributorLogin')}
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'customer'}
              className={activeTab === 'customer' ? 'active' : ''}
              onClick={() => setActiveTab('customer')}
            >
              {t('customerLogin')}
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'admin'}
              className={activeTab === 'admin' ? 'active' : ''}
              onClick={() => setActiveTab('admin')}
            >
              {t('adminLogin')}
            </button>
          </div>
          <div className="login-form-content">
            {renderFormContent()}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};


const HeaderProfile = ({ user, distributor, onLogout }) => {
    const { t } = useContext(LanguageContext);
    const [profilePic, setProfilePic] = useState(null); // Simple state for demo
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    if (!distributor) {
      return <button className="btn" onClick={onLogout}>{t('logout')}</button>;
    }

    return (
        <div className="header-profile" ref={dropdownRef}>
            <button className="profile-button" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                {profilePic ? (
                    <img src={profilePic} alt="Profile" className="profile-avatar" />
                ) : (
                    <div className="profile-avatar-placeholder">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    </div>
                )}
                <span>{user.name}</span>
                <svg className={`chevron ${isDropdownOpen ? 'open' : ''}`} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            {isDropdownOpen && (
                <div className="profile-dropdown">
                    <div className="dropdown-header">
                        <strong>{user.name}</strong>
                        <span className="user-role">{user.role}</span>
                    </div>
                    <div className="dropdown-info">
                        <p><strong>{t('distributorId')}:</strong> {distributor.id}</p>
                        <p><strong>{t('phone')}:</strong> {distributor.phone}</p>
                    </div>
                    <button className="btn btn-full" onClick={onLogout}>{t('logout')}</button>
                </div>
            )}
        </div>
    );
};

const SellerCustomersModal = ({ show, onClose, seller, customers }) => {
    const { t } = useContext(LanguageContext);
    const [searchTerm, setSearchTerm] = useState("");

    const filteredCustomers = useMemo(() => {
        if (!seller) return [];
        return customers
            .filter(c => c.sellerId === seller.id)
            .filter(c => 
                c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                String(c.phone).includes(searchTerm)
            );
    }, [seller, customers, searchTerm]);

    useEffect(() => {
        // Reset search term when modal opens for a new seller
        if (show) {
            setSearchTerm("");
        }
    }, [show]);

    if (!show || !seller) return null;

    return (
        <div className="dialog-overlay" onClick={onClose}>
            <div className="dialog-content large" onClick={e => e.stopPropagation()}>
                <div className="dialog-header">
                    <h3>{t('customersOf')} {seller.name}</h3>
                </div>
                <div className="dialog-body">
                    <div className="form-group">
                         <input 
                            type="text" 
                            placeholder={t('searchCustomers')}
                            className="input" 
                            value={searchTerm} 
                            onChange={(e) => setSearchTerm(e.target.value)} 
                         />
                    </div>
                    <div className="table-container modal-table">
                        <table>
                            <thead>
                                <tr><th>{t('name')}</th><th>{t('phone')}</th><th>{t('price')}</th></tr>
                            </thead>
                            <tbody>
                                {filteredCustomers.length > 0 ? filteredCustomers.map((c, i) => (
                                    <tr key={c.id} style={{ animationDelay: `${i * 30}ms`}}><td>{c.name}</td><td>{c.phone}</td><td>₹{c.pricePerBottle}</td></tr>
                                )) : (
                                    <tr><td colSpan={3} style={{textAlign: 'center'}}>{t('noCustomersFound')}</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="dialog-footer">
                    <button className="btn btn-primary" onClick={onClose}>{t('close')}</button>
                </div>
            </div>
        </div>
    );
};

const ConfirmationDialog = ({ show, onClose, onConfirm, title, children, confirmText, confirmVariant = 'destructive' }: React.PropsWithChildren<{ show: any, onClose: any, onConfirm: any, title: any, confirmText?: string, confirmVariant?: string }>) => {
    const { t } = useContext(LanguageContext);
    if (!show) return null;

    return (
        <div className="dialog-overlay" onClick={onClose}>
            <div className="dialog-content" onClick={e => e.stopPropagation()}>
                <div className="dialog-header">
                    <h3>{title}</h3>
                </div>
                <div className="dialog-body">
                    {children}
                </div>
                <div className="dialog-footer">
                    <button className="btn btn-secondary" onClick={onClose}>{t('cancel')}</button>
                    <button className={`btn btn-${confirmVariant}`} onClick={onConfirm}>{confirmText || t('confirmDelete')}</button>
                </div>
            </div>
        </div>
    );
};

// FIX: Added explicit types for props, including React.PropsWithChildren, to resolve TypeScript errors.
const FormDialog = ({ show, onClose, title, children }: React.PropsWithChildren<{ show: any, onClose: any, title: any }>) => {
    if (!show) return null;
    return (
        <div className="dialog-overlay" onClick={onClose}>
            <div className="dialog-content" onClick={e => e.stopPropagation()}>
                <div className="dialog-header">
                    <h3>{title}</h3>
                </div>
                <div className="dialog-body">
                    {children}
                </div>
            </div>
        </div>
    );
};


const AdminDashboard = ({ customers, distributors, sellers, allOrders, onAddDistributor, onDeleteDistributor, onBlockDistributor, onToggleDistributorStatus }) => {
  const { t } = useContext(LanguageContext);
  const [expandedDistributors, setExpandedDistributors] = useState(new Set());
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [selectedSeller, setSelectedSeller] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [newDistributorName, setNewDistributorName] = useState("");
  const [newDistributorPhone, setNewDistributorPhone] = useState("");
  const [newDistributorCommission, setNewDistributorCommission] = useState("");
  const [newDistributorQRCode, setNewDistributorQRCode] = useState(null);
  const [qrCodeFileName, setQrCodeFileName] = useState("Choose a file...");
  const [invoiceContext, setInvoiceContext] = useState({ show: false, distributor: null });
  const [reportContext, setReportContext] = useState({ show: false, timeframe: 'daily', orders: [] });
  const [distributorSearchTerm, setDistributorSearchTerm] = useState("");
  const [dialog, setDialog] = useState({ show: false, type: '', data: null });
  
  const toISODateString = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
  };
  
  const [reportStartDate, setReportStartDate] = useState(toISODateString(new Date()));
  const [reportEndDate, setReportEndDate] = useState(toISODateString(new Date()));


  const filteredDistributors = useMemo(() => {
    return distributors.filter(d =>
      d.id.toLowerCase().includes(distributorSearchTerm.toLowerCase())
    );
  }, [distributors, distributorSearchTerm]);

  const toggleDistributor = (distributorId) => {
    const newSet = new Set(expandedDistributors);
    if (newSet.has(distributorId)) {
        newSet.delete(distributorId);
    } else {
        newSet.add(distributorId);
    }
    setExpandedDistributors(newSet);
  };
  
  const openDialog = (type, data) => setDialog({ show: true, type, data });
  const closeDialog = () => setDialog({ show: false, type: '', data: null });

  const handleConfirmDialog = () => {
    const { type, data } = dialog;
    if (type === 'delete') {
      onDeleteDistributor(data);
    } else if (type === 'block') {
      onBlockDistributor(data);
    }
    closeDialog();
  };


  const handleViewCustomers = (seller) => {
    setSelectedSeller(seller);
    setIsCustomerModalOpen(true);
  };

  const handleGenerateInvoice = (distributor) => {
    setInvoiceContext({ show: true, distributor: distributor });
  };
  
  const handleGenerateReport = () => {
    const startDate = new Date(reportStartDate);
    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date(reportEndDate);
    endDate.setHours(23, 59, 59, 999);

    const filteredOrders = allOrders.filter(o => {
      if (o.status !== 'Fulfilled') return false;
      const orderDate = new Date(o.date);
      return orderDate >= startDate && orderDate <= endDate;
    });
    
    const timeframe = `${startDate.toLocaleDateString('en-IN')} to ${endDate.toLocaleDateString('en-IN')}`;
    setReportContext({ show: true, timeframe, orders: filteredOrders });
  };

  const handleCopyId = (id) => {
    navigator.clipboard.writeText(id).then(() => {
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    }).catch(err => {
        console.error('Failed to copy ID:', err);
        alert('Failed to copy ID.');
    });
  };
  
  const sellerPerformance: Record<string, { id: string; name: string; distributorId: string; bottlesSold: number; }> = useMemo(() => {
    const performance: Record<string, { id: string; name: string; distributorId: string; bottlesSold: number; }> = {};
    sellers.forEach(s => {
        performance[s.id] = { ...s, bottlesSold: 0 };
    });
    allOrders.forEach(order => {
        if (order.status === 'Fulfilled' && order.customer?.sellerId) {
            const sellerId = order.customer.sellerId;
            if (performance[sellerId]) {
                performance[sellerId].bottlesSold += order.quantity;
            }
        }
    });
    return performance;
  }, [sellers, allOrders]);
  
  const handleQRCodeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setQrCodeFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewDistributorQRCode(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setNewDistributorQRCode(null);
      setQrCodeFileName("Choose a file...");
    }
  };

  const handleAddDistributor = (e) => {
    e.preventDefault();
    if (!/^\d+$/.test(newDistributorPhone)) {
        alert("Phone number must contain only digits.");
        return;
    }
    if (isNaN(parseFloat(newDistributorCommission)) || parseFloat(newDistributorCommission) < 0) {
        alert("Please enter a valid, non-negative platform commission.");
        return;
    }
    const newId = `DIST-${String(Date.now()).slice(-6)}`;
    const newDistributor = { 
        id: newId, 
        name: newDistributorName, 
        // FIX: (line 1037) Convert phone string from state to number.
        phone: Number(newDistributorPhone), 
        region: "New Region", 
        bottlesSold: 0, 
        tier: "Low", 
        stock: 0,
        status: 'active',
        // FIX: Convert commission string from state to number.
        commissionPerBottle: Number(newDistributorCommission),
        paymentQRCode: newDistributorQRCode,
    };
    onAddDistributor(newDistributor);
    setNewDistributorName("");
    setNewDistributorPhone("");
    setNewDistributorCommission("");
    setNewDistributorQRCode(null);
    setQrCodeFileName("Choose a file...");
    e.target.reset();
  };
  
  const totalBottlesSold = useMemo(() => allOrders.filter(o => o.status === 'Fulfilled').reduce((sum, o) => sum + o.quantity, 0), [allOrders]);
  
  const platformRevenue = useMemo(() => {
    return allOrders
      .filter(o => o.status === 'Fulfilled' && o.customer?.distributorId)
      .reduce((sum, order) => {
        const distributor = distributors.find(d => d.id === order.customer.distributorId);
        const commission = distributor ? distributor.commissionPerBottle : 0;
        return sum + (order.quantity * commission);
    }, 0);
  }, [allOrders, distributors]);

  const platformMetrics = [
    { label: t('totalDistributors'), value: distributors.length.toLocaleString() },
    { label: t('totalCustomers'), value: customers.length.toLocaleString() },
    { label: t('bottlesSold'), value: totalBottlesSold.toLocaleString() },
    { label: t('platformRevenue'), value: platformRevenue.toFixed(2) }
  ];

  const ordersForInvoice = useMemo(() => {
    if (!invoiceContext.distributor) return [];
    return allOrders.filter(o => 
        o.status === 'Fulfilled' && 
        o.customer?.distributorId === invoiceContext.distributor.id
    );
  }, [allOrders, invoiceContext.distributor]);


  return (
    <>
      <h2>{t('adminDashboard')}</h2>
      <section className="card" style={{ animationDelay: '100ms' }}>
        <div className="card-header"><h3>{t('platformOverview')}</h3></div>
        <div className="platform-overview-grid">
          <div className="grid grid-cols-4 metric-container">
            {platformMetrics.map((metric, index) => (
               <div className="metric" key={index} style={{ animation: `enter-from-bottom 0.5s ease-out ${100 + index * 50}ms forwards`, opacity: 0 }}>
                  <h4>{metric.value}</h4>
                  <p>{metric.label}</p>
               </div>
            ))}
          </div>
          <div className="report-container">
            <h5>{t('platformReports')}</h5>
            <div className="form-group">
                <label htmlFor="report-start-date">{t('startDate')}</label>
                <input
                    type="date"
                    id="report-start-date"
                    className="input"
                    value={reportStartDate}
                    onChange={(e) => setReportStartDate(e.target.value)}
                />
            </div>
            <div className="form-group">
                <label htmlFor="report-end-date">{t('endDate')}</label>
                <input
                    type="date"
                    id="report-end-date"
                    className="input"
                    value={reportEndDate}
                    onChange={(e) => setReportEndDate(e.target.value)}
                    min={reportStartDate}
                />
            </div>
            <div className="form-group">
                 <button
                    className="btn btn-primary btn-full"
                    onClick={handleGenerateReport}
                    disabled={!reportStartDate || !reportEndDate || reportEndDate < reportStartDate}
                 >
                    {t('generateReport')}
                 </button>
            </div>
          </div>
        </div>
      </section>
      <section className="grid grid-cols-3" style={{ marginTop: '1.5rem', alignItems: 'flex-start' }}>
        <div className="card" style={{ gridColumn: 'span 2', animationDelay: '200ms' }}>
          <div className="card-header">
            <h3>{t('distributorNetwork')}</h3>
            <div className="search-container">
                <input
                    type="text"
                    placeholder={t('searchByDistributorId')}
                    className="input"
                    value={distributorSearchTerm}
                    onChange={(e) => setDistributorSearchTerm(e.target.value)}
                />
            </div>
          </div>
          <div className="table-container">
            <table className="tree-table">
              <thead>
                <tr>
                    <th style={{width: '40px'}}></th>
                    <th>{t('distributorSeller')}</th>
                    <th>{t('contactInfo')}</th>
                    <th>{t('performance')}</th>
                    <th>{t('status')}</th>
                    <th style={{width: '280px'}}>{t('actions')}</th>
                </tr>
              </thead>
              <tbody>
                {distributors.length === 0 && (
                    <tr><td colSpan={6} style={{textAlign: 'center'}}>No distributors yet. Add one to get started.</td></tr>
                )}
                {distributors.length > 0 && filteredDistributors.length === 0 && (
                    <tr><td colSpan={6} style={{textAlign: 'center'}}>{t('noDistributorsFound')} "{distributorSearchTerm}".</td></tr>
                )}
                {filteredDistributors.map((d, dIndex) => {
                  const isExpanded = expandedDistributors.has(d.id);
                  const sellersForDist = Object.values(sellerPerformance).filter(s => s.distributorId === d.id);
                  return (
                    <React.Fragment key={d.id}>
                      <tr className={`distributor-row ${d.status === 'blocked' ? 'blocked' : ''}`} style={{ animationDelay: `${dIndex * 100}ms` }}>
                        <td>
                          {sellersForDist.length > 0 && (
                            <button className="tree-toggle-btn" onClick={() => toggleDistributor(d.id)}>
                              <svg className={`chevron ${isExpanded ? 'open' : ''}`} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </button>
                          )}
                        </td>
                        <td>
                          <strong>{d.name}</strong>
                          <div className="id-container">
                            <span className="distributor-id">{d.id}</span>
                            <button title="Copy ID" className="copy-btn" onClick={() => handleCopyId(d.id)}>
                              {copiedId === d.id ? (
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24" fill="none" stroke="hsl(var(--success-hsl))" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                              ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                              )}
                            </button>
                          </div>
                        </td>
                        <td>{d.phone}</td>
                        <td>
                          {d.bottlesSold.toLocaleString()} {t('bottles')} ({d.tier} Tier)
                          <br />
                          <small>Commission: ₹{d.commissionPerBottle?.toFixed(2)}</small>
                        </td>
                        <td>
                            <span className={`status-pill ${d.status}`}>
                                {t(d.status as keyof typeof translations.en)}
                            </span>
                        </td>
                        <td className="actions-cell">
                            <button className="btn btn-secondary btn-sm" onClick={() => handleGenerateInvoice(d)}>Invoice</button>
                             {d.status === 'active' ? (
                                <button className="btn btn-secondary btn-sm" onClick={() => openDialog('block', d)}>{t('block')}</button>
                            ) : (
                                <button className="btn btn-primary btn-sm" onClick={() => onToggleDistributorStatus(d.id, 'active')}>{t('unblock')}</button>
                            )}
                            <button className="btn btn-destructive btn-sm" onClick={() => openDialog('delete', d)}>{t('delete')}</button>
                        </td>
                      </tr>
                      {isExpanded && sellersForDist.map((s, sIndex) => (
                        <tr key={s.id} className="seller-row" style={{ animationDelay: `${sIndex * 50}ms`}}>
                           <td></td>
                           <td className="indented-cell">{s.name}</td>
                           <td>-</td>
                           <td>{s.bottlesSold.toLocaleString()} {t('bottles')}</td>
                           <td>-</td>
                           <td className="actions-cell">
                                <button className="btn btn-secondary" onClick={() => handleViewCustomers(s)}>{t('viewCustomers')}</button>
                           </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card" style={{ animationDelay: '300ms' }}>
                <div className="card-header"><h3>{t('addDistributor')}</h3></div>
                <form onSubmit={handleAddDistributor}>
                    <div className="form-group">
                        <label htmlFor="name">{t('name')}</label>
                        <input type="text" id="name" className="input" required value={newDistributorName} onChange={e => setNewDistributorName(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">{t('phone')}</label>
                        <input type="tel" id="phone" className="input" required value={newDistributorPhone} onChange={e => setNewDistributorPhone(e.target.value)} />
                    </div>
                     <div className="form-group">
                        <label htmlFor="commission">{t('platformCommissionPerBottle')}</label>
                        <input 
                            type="number" 
                            id="commission" 
                            className="input" 
                            required 
                            value={newDistributorCommission} 
                            onChange={e => setNewDistributorCommission(e.target.value)} 
                            placeholder="e.g., 0.80"
                            min="0"
                            step="0.01"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="qrCode">{t('uploadPaymentQRCode')}</label>
                        <input 
                            type="file" 
                            id="qrCode" 
                            name="qrCode"
                            className="input-file" 
                            onChange={handleQRCodeUpload}
                            accept="image/png, image/jpeg, image/webp"
                        />
                        <label htmlFor="qrCode" className="btn-file-label">
                            {qrCodeFileName}
                        </label>
                    </div>
                    <button type="submit" className="btn btn-primary btn-full">{t('addDistributor')}</button>
                </form>
            </div>
        </div>
      </section>
      <SellerCustomersModal
        show={isCustomerModalOpen}
        onClose={() => setIsCustomerModalOpen(false)}
        seller={selectedSeller}
        customers={customers}
      />
       <InvoiceDialog
        show={invoiceContext.show}
        onClose={() => setInvoiceContext({ show: false, distributor: null })}
        distributor={invoiceContext.distributor}
        orders={ordersForInvoice}
        title={`Daily Invoice for ${invoiceContext.distributor?.name}`}
        userRole="admin"
      />
       <InvoiceDialog
        show={reportContext.show}
        onClose={() => setReportContext({ show: false, timeframe: 'daily', orders: [] })}
        distributor={{ name: 'Platform Admin' }}
        orders={reportContext.orders}
        title={`Platform Financial Report: ${reportContext.timeframe}`}
        userRole="platform_admin"
        allData={{ distributors, sellers, customers }}
        timeframe={reportContext.timeframe}
      />
      <ConfirmationDialog
        show={dialog.show}
        onClose={closeDialog}
        onConfirm={handleConfirmDialog}
        title={dialog.type === 'delete' ? t('confirmDelete') : t('confirmBlock')}
        confirmText={dialog.type === 'delete' ? t('delete') : t('block')}
      >
        {dialog.type === 'delete' && (
          <p>Are you sure you want to delete distributor "{dialog.data?.name}"? This will also delete all associated sellers, customers, and their orders. This action cannot be undone.</p>
        )}
        {dialog.type === 'block' && (
          <p>Are you sure you want to block distributor "{dialog.data?.name}"? They will no longer be able to log in.</p>
        )}
      </ConfirmationDialog>
    </>
  );
};

const OrderManagement = ({ orders, onUpdateStatus, sellers }) => {
    const { t } = useContext(LanguageContext);
    const [activeTab, setActiveTab] = useState('Pending');

    const getSellerName = (sellerId) => {
        if (!sellerId || !sellers) return '-';
        const seller = sellers.find(s => s.id === sellerId);
        return seller ? seller.name : '-';
    };

    const tabCounts = useMemo(() => ({
        Pending: orders.filter(o => o.status === 'Pending').length,
        Fulfilled: orders.filter(o => o.status === 'Fulfilled').length,
        Rejected: orders.filter(o => o.status === 'Rejected').length,
    }), [orders]);

    const filteredOrders = useMemo(() => {
        return orders.filter(o => o.status === activeTab);
    }, [orders, activeTab]);

    return (
        <>
            <div className="tabs-container nested-tabs">
                {(['Pending', 'Fulfilled', 'Rejected'] as const).map(tabName => (
                    <button
                        key={tabName}
                        className={`tab-button ${activeTab === tabName ? 'active' : ''}`}
                        onClick={() => setActiveTab(tabName)}
                    >
                        {t(tabName.toLowerCase() as keyof typeof translations.en) || tabName} ({tabCounts[tabName]})
                    </button>
                ))}
            </div>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>{t('orderId')}</th>
                            <th>{t('customer')}</th>
                            <th>{t('seller')}</th>
                            <th>{t('quantity')}</th>
                            {activeTab === 'Pending' && <th>{t('actions')}</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.length > 0 ? filteredOrders.map((order, index) => {
                            const customerName = typeof order.customer === 'object' ? order.customer.name : order.customer;
                            const sellerName = typeof order.customer === 'object' ? getSellerName(order.customer.sellerId) : '-';
                            return (
                                <tr key={order.id} style={{ animationDelay: `${index * 50}ms` }}>
                                    <td>{order.id}</td>
                                    <td>{customerName}</td>
                                    <td>{sellerName}</td>
                                    <td>{order.quantity}</td>
                                    {activeTab === 'Pending' && (
                                        <td className="actions-cell">
                                            <button className="btn btn-primary btn-sm" onClick={() => onUpdateStatus(order.id, 'Fulfilled')}>{t('accept')}</button>
                                            <button className="btn btn-destructive btn-sm" onClick={() => onUpdateStatus(order.id, 'Rejected')}>{t('reject')}</button>
                                        </td>
                                    )}
                                </tr>
                            );
                        }) : (
                            <tr>
                                <td colSpan={activeTab === 'Pending' ? 5 : 4} style={{ textAlign: 'center' }}>
                                    {t('noResultsFound')}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
};

const InvoiceDialog = ({ show, onClose, distributor, orders, title, userRole = 'distributor', seller = null, allData = null, timeframe = 'daily' }) => {
    const [invoice, setInvoice] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { t } = useContext(LanguageContext);

    useEffect(() => {
        if (show) {
            // For complex platform reports, use the Gemini API.
            if (userRole === 'platform_admin') {
                const fetchInvoice = async () => {
                    setIsLoading(true);
                    setInvoice('');
                    try {
                        const result = await generateInvoiceWithGemini(distributor, orders, seller, userRole, allData, timeframe);
                        setInvoice(result);
                    } catch (error) {
                        console.error("Gemini Error:", error);
                        setInvoice(`Error generating invoice: ${error.message}`);
                    }
                    setIsLoading(false);
                };
                fetchInvoice();
            } else {
                // For standard invoices, generate locally for speed.
                setIsLoading(false); // No loading needed
                try {
                    const result = generateInvoiceLocally(distributor, orders, seller, userRole, allData);
                    setInvoice(result);
                } catch (error) {
                    console.error("Local Invoice Error:", error);
                    setInvoice(`Error generating invoice: ${error.message}`);
                }
            }
        }
    }, [show, distributor, orders, title, userRole, seller, allData, timeframe]);

    const handleDownload = () => {
        if (!invoice) return;
        const printableContent = `
            <html>
                <head>
                    <title>${title}</title>
                    <style>
                        body { font-family: monospace; line-height: 1.6; padding: 20px; }
                        pre { white-space: pre-wrap; word-wrap: break-word; }
                        h2 { font-family: sans-serif; }
                    </style>
                </head>
                <body>
                    <h2>${title}</h2>
                    <pre>${invoice}</pre>
                </body>
            </html>`;
        const printWindow = window.open('', '_blank');
        printWindow.document.write(printableContent);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
    };

    if (!show) return null;
    
    const canDownload = !isLoading && invoice.trim() && !invoice.startsWith('Error') && !invoice.startsWith('No fulfilled');

    return (
        <div className="dialog-overlay" onClick={onClose}>
            <div className="dialog-content large" onClick={e => e.stopPropagation()}>
                <div className="dialog-header">
                    <h3>{title}</h3>
                </div>
                <div className="dialog-body">
                    {isLoading ? (
                        <p>{t('invoiceLoading')}</p>
                    ) : (
                        <div className="invoice-body-container">
                            <div className="invoice-text-content">
                                <pre>{invoice}</pre>
                            </div>
                        </div>
                    )}
                </div>
                <div className="dialog-footer">
                    <button className="btn btn-secondary" onClick={handleDownload} disabled={!canDownload}>{t('download')}</button>
                    <button className="btn btn-primary" onClick={onClose}>{t('close')}</button>
                </div>
            </div>
        </div>
    );
};

const CustomerList = ({ customers, sellers, openDeleteDialog }) => {
    const { t } = useContext(LanguageContext);
    const [activeSellerId, setActiveSellerId] = useState(sellers[0]?.id || null);

    useEffect(() => {
        if (sellers.length > 0 && !sellers.some(s => s.id === activeSellerId)) {
            setActiveSellerId(sellers[0].id);
        } else if (sellers.length === 0) {
            setActiveSellerId(null);
        }
    }, [sellers, activeSellerId]);

    const filteredCustomers = useMemo(() => {
        if (!activeSellerId) return [];
        return customers.filter(c => c.sellerId === activeSellerId);
    }, [customers, activeSellerId]);

    return (
        <>
            {sellers.length > 0 ? (
                <>
                    <div className="tabs-container nested-tabs">
                        {sellers.map(seller => (
                            <button
                                key={seller.id}
                                className={`tab-button ${activeSellerId === seller.id ? 'active' : ''}`}
                                onClick={() => setActiveSellerId(seller.id)}
                            >
                                {seller.name}
                            </button>
                        ))}
                    </div>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>{t('name')}</th>
                                    <th>{t('phone')}</th>
                                    <th>{t('price')}</th>
                                    <th>{t('actions')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredCustomers.map((customer, index) => (
                                    <tr key={customer.id} style={{ animationDelay: `${index * 50}ms` }}>
                                        <td>{customer.name}</td>
                                        <td>{customer.phone}</td>
                                        <td>₹{customer.pricePerBottle}</td>
                                        <td className="actions-cell">
                                            <button className="btn btn-destructive btn-sm" onClick={() => openDeleteDialog(customer)}>{t('delete')}</button>
                                        </td>
                                    </tr>
                                ))}
                                {filteredCustomers.length === 0 && (
                                    <tr>
                                        <td colSpan={4} style={{ textAlign: 'center' }}>{t('noResultsFound')}</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </>
            ) : (
                <p>{customers.length > 0 ? t('noSellers') : t('noResultsFound')}</p>
            )}
        </>
    );
};

const SellerManagement = ({ orders, sellers, openDeleteDialog, onGenerateInvoice }) => {
    const { t } = useContext(LanguageContext);

    const salesBySeller = sellers.map(seller => {
        const totalBottles = orders
            .filter(order => order.status === 'Fulfilled' && order.customer?.sellerId === seller.id)
            .reduce((sum, order) => sum + order.quantity, 0);
        return { ...seller, totalBottles };
    });

    return (
        <>
            {sellers.length > 0 ? (
                <ul className="seller-management-list">
                    {salesBySeller.map((seller, index) => (
                        <li key={seller.id} style={{ animationDelay: `${index * 50}ms` }}>
                            <span>{seller.name}</span>
                            <div className="seller-actions">
                                <strong>{seller.totalBottles} {t('bottles')}</strong>
                                <button className="btn btn-secondary btn-sm" onClick={() => onGenerateInvoice(seller)}>Invoice</button>
                                <button className="btn btn-destructive btn-sm" onClick={() => openDeleteDialog(seller)}>{t('delete')}</button>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>{t('noResultsFound')}</p>
            )}
        </>
    );
};

const StockManagementForm = ({ distributorId, currentStock, onUpdateStock }) => {
    const { t } = useContext(LanguageContext);
    const [quantity, setQuantity] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!quantity || Number(quantity) <= 0) {
            alert("Please enter a positive number of bottles to add.");
            return;
        }
        onUpdateStock(distributorId, Number(quantity));
        setQuantity("");
        alert(t('stockUpdatedSuccessfully'));
    };

    return (
        <div>
            <div className="stock-info">
                <span>{t('currentStock')}</span>
                <strong className="stock-value">{currentStock.toLocaleString()}</strong>
            </div>
            <form onSubmit={handleSubmit} className="add-stock-form">
                <input
                    type="number"
                    className="input"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder={t('bottlesToAdd')}
                    min="1"
                    required
                    aria-label={t('bottlesToAdd')}
                />
                <button type="submit" className="btn btn-primary">{t('addStock')}</button>
            </form>
        </div>
    );
};

const AddSellerForm = ({ distributorId, onAddSeller, onSuccess }) => {
    const { t } = useContext(LanguageContext);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim() || !price.trim()) {
            alert("Please enter a seller name and purchase price.");
            return;
        }

        const newSeller = {
            id: `SELL-${distributorId.substring(5)}-${String(Date.now()).slice(-4)}`,
            name,
            // FIX: (line 1354) Convert price string from state to a number.
            purchasePricePerBottle: Number(price),
            distributorId,
        };

        onAddSeller(newSeller);
        setName("");
        setPrice("");
        alert(t('sellerAddedSuccessfully'));
        onSuccess?.();
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="seller-name">{t('sellerName')}</label>
                <input id="seller-name" type="text" className="input" value={name} onChange={e => setName(e.target.value)} required />
            </div>
             <div className="form-group">
                <label htmlFor="seller-price">{t('purchasePricePerBottle')}</label>
                <input
                    id="seller-price"
                    type="number"
                    className="input"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    placeholder="e.g., 10"
                    min="0"
                    required
                />
            </div>
            <button type="submit" className="btn btn-primary btn-full">{t('addSeller')}</button>
        </form>
    );
};

const AddCustomerForm = ({ sellers, distributorId, onAddCustomer, onSuccess }) => {
    const { t } = useContext(LanguageContext);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [price, setPrice] = useState("");
    const [sellerId, setSellerId] = useState(sellers[0]?.id || "");

    useEffect(() => {
        if (sellers.length > 0 && !sellerId) {
            setSellerId(sellers[0].id);
        }
    }, [sellers, sellerId]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !phone || !sellerId || !price) {
            alert("Please fill all required fields (Name, Phone, Price, and Seller).");
            return;
        }
        if (!/^\d+$/.test(phone)) {
            alert("Phone number must contain only digits.");
            return;
        }

        const newCustomer = {
            id: `CUST-${String(Date.now()).slice(-6)}`,
            name,
            // FIX: (line 1357) Convert phone string from state to number.
            phone: Number(phone),
            // FIX: Convert price string from state to number.
            pricePerBottle: Number(price),
            distributorId,
            sellerId,
        };

        onAddCustomer(newCustomer);

        setName("");
        setPhone("");
        setPrice("");
        alert(t('customerAddedSuccessfully'));
        onSuccess?.();
    };
    
    return (
        <>
            {sellers.length === 0 ? (
                 <p>{t('noSellersToAddCustomer')}</p>
            ) : (
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="customer-name">{t('customerName')}</label>
                        <input id="customer-name" type="text" className="input" value={name} onChange={e => setName(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="customer-phone">{t('customerPhone')}</label>
                        <input id="customer-phone" type="tel" className="input" value={phone} onChange={e => setPhone(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="customer-price">{t('pricePerBottle')}</label>
                        <input
                            id="customer-price"
                            type="number"
                            className="input"
                            value={price}
                            onChange={e => setPrice(e.target.value)}
                            placeholder="e.g., 25"
                            min="0"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="seller-select">{t('assignToSeller')}</label>
                        <select id="seller-select" className="input" value={sellerId} onChange={e => setSellerId(e.target.value)} required>
                            {sellers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary btn-full">{t('addCustomer')}</button>
                </form>
            )}
        </>
    );
};

const PurchaseManagement = ({ purchases, onAddPurchase, onDeletePurchase }) => {
    const { t } = useContext(LanguageContext);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formState, setFormState] = useState({ supplierName: '', quantity: '', pricePerBottle: '', date: '' });
    const [itemToDelete, setItemToDelete] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // FIX: (line 1733) Convert quantity and price from string to number before passing to handler.
        onAddPurchase({
            ...formState,
            quantity: Number(formState.quantity),
            pricePerBottle: Number(formState.pricePerBottle)
        });
        setFormState({ supplierName: '', quantity: '', pricePerBottle: '', date: '' });
        setIsModalOpen(false);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            onDeletePurchase(itemToDelete.id);
            setItemToDelete(null);
        }
    };

    return (
        <>
            <div className="tab-content-header">
                <button className="btn btn-primary" onClick={() => downloadAsPdf(t('purchases'), 'purchase-table')}>{t('downloadAsPDF')}</button>
                <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>{t('addNewPurchase')}</button>
            </div>
            <div className="table-container">
                <table id="purchase-table">
                    <thead>
                        <tr>
                            <th>{t('date')}</th>
                            <th>{t('supplierName')}</th>
                            <th>{t('quantity')}</th>
                            <th>{t('pricePerBottle')}</th>
                            <th>{t('totalCost')}</th>
                            <th>{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {purchases.length > 0 ? purchases.map(p => (
                            <tr key={p.id}>
                                <td>{new Date(p.date).toLocaleDateString()}</td>
                                <td>{p.supplierName}</td>
                                <td>{p.quantity}</td>
                                <td>₹{Number(p.pricePerBottle).toFixed(2)}</td>
                                <td>₹{(p.quantity * p.pricePerBottle).toFixed(2)}</td>
                                <td className="actions-cell">
                                    <button className="btn btn-destructive btn-sm" onClick={() => setItemToDelete(p)}>{t('delete')}</button>
                                </td>
                            </tr>
                        )) : <tr><td colSpan={6} style={{ textAlign: 'center' }}>{t('noDataAvailable')}</td></tr>}
                    </tbody>
                </table>
            </div>
            <FormDialog show={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('addNewPurchase')}>
                <form onSubmit={handleSubmit}>
                    <div className="form-group"><label>{t('supplierName')}</label><input type="text" name="supplierName" className="input" value={formState.supplierName} onChange={handleInputChange} required /></div>
                    <div className="form-group"><label>{t('date')}</label><input type="date" name="date" className="input" value={formState.date} onChange={handleInputChange} required /></div>
                    <div className="form-group"><label>{t('quantity')}</label><input type="number" name="quantity" className="input" value={formState.quantity} onChange={handleInputChange} required min="1" /></div>
                    <div className="form-group"><label>{t('pricePerBottle')}</label><input type="number" name="pricePerBottle" className="input" value={formState.pricePerBottle} onChange={handleInputChange} required min="0" step="0.01" /></div>
                    <button type="submit" className="btn btn-primary btn-full">{t('addStock')}</button>
                </form>
            </FormDialog>
            <ConfirmationDialog show={!!itemToDelete} onClose={() => setItemToDelete(null)} onConfirm={handleConfirmDelete} title={t('confirmDelete')}>
                <p>Are you sure you want to delete this purchase record? This won't affect current stock levels.</p>
            </ConfirmationDialog>
        </>
    );
};

const ExpenseManagement = ({ expenses, onAddExpense, onDeleteExpense }) => {
    const { t } = useContext(LanguageContext);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formState, setFormState] = useState({ date: '', category: '', amount: '', description: '' });
    const [itemToDelete, setItemToDelete] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // FIX: Convert amount string from state to number before passing to handler.
        onAddExpense({ ...formState, amount: Number(formState.amount) });
        setFormState({ date: '', category: '', amount: '', description: '' });
        setIsModalOpen(false);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            onDeleteExpense(itemToDelete.id);
            setItemToDelete(null);
        }
    };

    return (
        <>
            <div className="tab-content-header">
                <button className="btn btn-primary" onClick={() => downloadAsPdf(t('expenses'), 'expense-table')}>{t('downloadAsPDF')}</button>
                <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>{t('addNewExpense')}</button>
            </div>
            <div className="table-container">
                <table id="expense-table">
                    <thead>
                        <tr>
                            <th>{t('date')}</th>
                            <th>{t('category')}</th>
                            <th>{t('amount')}</th>
                            <th>{t('description')}</th>
                            <th>{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {expenses.length > 0 ? expenses.map(e => (
                            <tr key={e.id}>
                                <td>{new Date(e.date).toLocaleDateString()}</td>
                                <td>{e.category}</td>
                                <td>₹{Number(e.amount).toFixed(2)}</td>
                                <td>{e.description}</td>
                                <td className="actions-cell">
                                    <button className="btn btn-destructive btn-sm" onClick={() => setItemToDelete(e)}>{t('delete')}</button>
                                </td>
                            </tr>
                        )) : <tr><td colSpan={5} style={{ textAlign: 'center' }}>{t('noDataAvailable')}</td></tr>}
                    </tbody>
                </table>
            </div>
            <FormDialog show={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('addNewExpense')}>
                <form onSubmit={handleSubmit}>
                    <div className="form-group"><label>{t('date')}</label><input type="date" name="date" className="input" value={formState.date} onChange={handleInputChange} required /></div>
                    <div className="form-group"><label>{t('category')}</label><input type="text" name="category" placeholder="e.g., Fuel, Rent" className="input" value={formState.category} onChange={handleInputChange} required /></div>
                    <div className="form-group"><label>{t('amount')}</label><input type="number" name="amount" className="input" value={formState.amount} onChange={handleInputChange} required min="0" step="0.01" /></div>
                    <div className="form-group"><label>{t('description')}</label><input type="text" name="description" className="input" value={formState.description} onChange={handleInputChange} /></div>
                    <button type="submit" className="btn btn-primary btn-full">{t('addSeller')}</button>
                </form>
            </FormDialog>
            <ConfirmationDialog show={!!itemToDelete} onClose={() => setItemToDelete(null)} onConfirm={handleConfirmDelete} title={t('confirmDelete')}>
                <p>Are you sure you want to delete this expense record?</p>
            </ConfirmationDialog>
        </>
    );
};

const EmployeeManagement = ({ employees, onAddEmployee, onDeleteEmployee }) => {
    const { t } = useContext(LanguageContext);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formState, setFormState] = useState({ name: '', role: '', dailyRate: '' });
    const [itemToDelete, setItemToDelete] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddEmployee({ ...formState, dailyRate: Number(formState.dailyRate) });
        setFormState({ name: '', role: '', dailyRate: '' });
        setIsModalOpen(false);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            onDeleteEmployee(itemToDelete.id);
            setItemToDelete(null);
        }
    };
    
    return (
        <>
            <div className="tab-content-header">
                <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>{t('addNewEmployee')}</button>
            </div>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>{t('employeeName')}</th>
                            <th>{t('role')}</th>
                            <th>{t('dailyRate')}</th>
                            <th>{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                         {employees.length > 0 ? employees.map(emp => (
                            <tr key={emp.id}>
                                <td>{emp.name}</td>
                                <td>{emp.role}</td>
                                <td>₹{Number(emp.dailyRate).toFixed(2)}</td>
                                <td className="actions-cell">
                                    <button className="btn btn-destructive btn-sm" onClick={() => setItemToDelete(emp)}>{t('delete')}</button>
                                </td>
                            </tr>
                        )) : <tr><td colSpan={4} style={{ textAlign: 'center' }}>{t('noResultsFound')}</td></tr>}
                    </tbody>
                </table>
            </div>
             <FormDialog show={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('addNewEmployee')}>
                <form onSubmit={handleSubmit}>
                    <div className="form-group"><label>{t('employeeName')}</label><input type="text" name="name" className="input" value={formState.name} onChange={handleInputChange} required /></div>
                    <div className="form-group"><label>{t('role')}</label><input type="text" name="role" placeholder="e.g., Driver, Seller" className="input" value={formState.role} onChange={handleInputChange} required /></div>
                    <div className="form-group"><label>{t('dailyRate')}</label><input type="number" name="dailyRate" className="input" value={formState.dailyRate} onChange={handleInputChange} required min="0" /></div>
                    <button type="submit" className="btn btn-primary btn-full">{t('addSeller')}</button>
                </form>
            </FormDialog>
            <ConfirmationDialog show={!!itemToDelete} onClose={() => setItemToDelete(null)} onConfirm={handleConfirmDelete} title={t('confirmDelete')}>
                <p>Are you sure you want to delete employee "{itemToDelete?.name}"?</p>
            </ConfirmationDialog>
        </>
    );
};

const SalarySheet = ({ employees, salaries, attendance, onUpdateSalaryStatus, distributorName }) => {
    const { t } = useContext(LanguageContext);
    const [selectedMonth, setSelectedMonth] = useState(`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`);
    const [salaryData, setSalaryData] = useState({});

    useEffect(() => {
        const newSalaryData = {};
        const [year, month] = selectedMonth.split('-').map(Number);
        
        employees.forEach(emp => {
            const attendanceForMonth = attendance.filter(a => 
                a.employeeId === emp.id && 
                a.date.startsWith(selectedMonth)
            );

            const daysPresent = attendanceForMonth.reduce((acc, day) => {
                if (day.status === 'P') return acc + 1;
                if (day.status === 'HD') return acc + 0.5;
                return acc;
            }, 0);

            const basePay = daysPresent * (emp.dailyRate || 0);
            const existingRecord = salaries.find(s => s.employeeId === emp.id && s.month === month && s.year === year);

            newSalaryData[emp.id] = {
                daysPresent,
                basePay,
                incentive: existingRecord?.incentive || 0,
                overtime: existingRecord?.overtime || 0,
                status: existingRecord?.status || 'Unpaid'
            };
        });
        setSalaryData(newSalaryData);
    }, [selectedMonth, employees, attendance, salaries]);

    const handleFinancialsChange = (employeeId, field, value) => {
        const numericValue = value === '' ? 0 : parseFloat(value);
        if (isNaN(numericValue)) return;

        setSalaryData(prev => ({
            ...prev,
            [employeeId]: {
                ...prev[employeeId],
                [field]: numericValue
            }
        }));
    };

    const handleMarkAsPaid = (employee) => {
        const data = salaryData[employee.id];
        const [year, month] = selectedMonth.split('-').map(Number);
        const totalPay = data.basePay + data.incentive + data.overtime;

        const salaryRecord = {
            employeeId: employee.id,
            month,
            year,
            status: 'Paid',
            daysPresent: data.daysPresent,
            basePay: data.basePay,
            incentive: data.incentive,
            overtime: data.overtime,
            totalPay
        };
        onUpdateSalaryStatus(salaryRecord);
    };

    const downloadSalarySlip = (employee, data) => {
        const [year, monthName] = [
            selectedMonth.split('-')[0], 
            new Date(selectedMonth + '-02').toLocaleString('default', { month: 'long' })
        ];
        const totalPay = data.basePay + data.incentive + data.overtime;
        const title = `Salary Slip - ${employee.name} - ${monthName} ${year}`;

        const slipHTML = `
            <html>
            <head>
                <title>${title}</title>
                <style>
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 30px; background-color: #f9f9f9; color: #333; }
                    .slip-container { max-width: 800px; margin: auto; background: #fff; padding: 30px; border: 1px solid #eee; box-shadow: 0 0 10px rgba(0,0,0,0.05); }
                    .header { text-align: center; border-bottom: 2px solid #007bff; padding-bottom: 20px; margin-bottom: 20px; }
                    .header h1 { margin: 0; color: #007bff; font-size: 24px; }
                    .header h2 { margin: 5px 0 0; font-weight: normal; font-size: 18px; }
                    .employee-details, .salary-details { width: 100%; margin-bottom: 25px; }
                    .employee-details td, .salary-details td { padding: 8px 0; }
                    .employee-details td:first-child { font-weight: bold; width: 150px; }
                    .section-title { font-size: 16px; font-weight: bold; color: #007bff; border-bottom: 1px solid #eee; padding-bottom: 5px; margin-bottom: 15px; }
                    .salary-table { width: 100%; border-collapse: collapse; }
                    .salary-table th, .salary-table td { border: 1px solid #ddd; padding: 10px; text-align: left; }
                    .salary-table th { background-color: #f2f9ff; }
                    .salary-table .amount { text-align: right; }
                    .total-row { font-weight: bold; background-color: #f2f9ff; }
                    .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #888; }
                </style>
            </head>
            <body>
                <div class="slip-container">
                    <div class="header">
                        <h1>${distributorName}</h1>
                        <h2>Salary Slip for ${monthName}, ${year}</h2>
                    </div>
                    <div class="section-title">Employee Information</div>
                    <table class="employee-details">
                        <tr><td>Employee Name:</td><td>${employee.name}</td></tr>
                        <tr><td>Employee ID:</td><td>${employee.id}</td></tr>
                        <tr><td>Role:</td><td>${employee.role}</td></tr>
                    </table>
                    <div class="section-title">Salary Calculation</div>
                    <table class="salary-table">
                        <thead>
                            <tr>
                                <th>Description</th>
                                <th class="amount">Amount (₹)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td>Base Pay (${data.daysPresent} days @ ₹${employee.dailyRate}/day)</td><td class="amount">${data.basePay.toFixed(2)}</td></tr>
                            <tr><td>Incentive</td><td class="amount">${data.incentive.toFixed(2)}</td></tr>
                            <tr><td>Overtime</td><td class="amount">${data.overtime.toFixed(2)}</td></tr>
                            <tr class="total-row"><td>Total Gross Salary</td><td class="amount">₹${totalPay.toFixed(2)}</td></tr>
                        </tbody>
                    </table>
                    <div class="footer">
                        This is a computer-generated salary slip and does not require a signature.
                    </div>
                </div>
            </body>
            </html>
        `;
        
        const printWindow = window.open('', '_blank');
        printWindow.document.write(slipHTML);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => printWindow.print(), 500);
    };

    return (
        <>
            <div className="tab-content-header">
                 <div className="form-group" style={{ marginBottom: 0, marginRight: 'auto' }}>
                    <label htmlFor="month-select" style={{ marginRight: '0.5rem' }}>{t('selectMonth')}:</label>
                    <input type="month" id="month-select" className="input" value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)} />
                </div>
                <button className="btn btn-primary" onClick={() => downloadAsPdf(`${t('salarySheet')} - ${selectedMonth}`, 'salary-sheet-table')}>{t('downloadMonthlySummary')}</button>
            </div>
             <div className="table-container sheet-table">
                <table id="salary-sheet-table">
                    <thead>
                        <tr>
                            <th>{t('employee')}</th>
                            <th>{t('daysPresent')}</th>
                            <th>{t('basePay')}</th>
                            <th>{t('incentive')}</th>
                            <th>{t('overtime')}</th>
                            <th>{t('totalPay')}</th>
                            <th>{t('status')}</th>
                            <th>{t('actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(emp => {
                            const data = salaryData[emp.id];
                            if (!data) return <tr key={emp.id}><td colSpan={8}>Loading...</td></tr>;
                            
                            const totalPay = data.basePay + data.incentive + data.overtime;
                            const isPaid = data.status === 'Paid';

                            return (
                                <tr key={emp.id}>
                                    <td>{emp.name}</td>
                                    <td>{data.daysPresent}</td>
                                    <td>₹{data.basePay.toFixed(2)}</td>
                                    <td className="financial-input-cell">
                                        <input 
                                            type="number" 
                                            className="input sheet-input"
                                            value={data.incentive}
                                            onChange={(e) => handleFinancialsChange(emp.id, 'incentive', e.target.value)}
                                            disabled={isPaid}
                                            placeholder="0"
                                        />
                                    </td>
                                     <td className="financial-input-cell">
                                        <input 
                                            type="number" 
                                            className="input sheet-input"
                                            value={data.overtime}
                                            onChange={(e) => handleFinancialsChange(emp.id, 'overtime', e.target.value)}
                                            disabled={isPaid}
                                            placeholder="0"
                                        />
                                    </td>
                                    <td><strong>₹{totalPay.toFixed(2)}</strong></td>
                                    <td><span className={`status-pill ${data.status.toLowerCase()}`}>{t(data.status.toLowerCase())}</span></td>
                                    <td className="actions-cell">
                                        {!isPaid && (
                                            <button className="btn btn-primary btn-sm" onClick={() => handleMarkAsPaid(emp)}>{t('markAsPaid')}</button>
                                        )}
                                         <button className="btn btn-secondary btn-sm" onClick={() => downloadSalarySlip(emp, data)}>{t('downloadSlip')}</button>
                                    </td>
                                </tr>
                            );
                        })}
                         {employees.length === 0 && <tr><td colSpan={8} style={{ textAlign: 'center' }}>{t('noResultsFound')}</td></tr>}
                    </tbody>
                </table>
            </div>
        </>
    );
};

const AttendanceSheet = ({ employees, attendance, onUpdateAttendance }) => {
    const { t } = useContext(LanguageContext);
    const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
    const [monthlyData, setMonthlyData] = useState({});

    const { daysInMonth } = useMemo(() => {
        const [year, month] = selectedMonth.split('-').map(Number);
        return {
            daysInMonth: new Date(year, month, 0).getDate(),
        };
    }, [selectedMonth]);
    
    useEffect(() => {
        const data = {};
        employees.forEach(emp => {
            data[emp.id] = {};
            for (let day = 1; day <= daysInMonth; day++) {
                const dateStr = `${selectedMonth}-${String(day).padStart(2, '0')}`;
                const record = attendance.find(a => a.employeeId === emp.id && a.date === dateStr);
                data[emp.id][dateStr] = {
                    status: record?.status || '',
                    inTime: record?.inTime || '',
                    outTime: record?.outTime || '',
                };
            }
        });
        setMonthlyData(data);
    }, [selectedMonth, employees, attendance, daysInMonth]);

    const handleAttendanceChange = (employeeId, date, field, value) => {
        setMonthlyData(prev => {
            const updatedEmployeeData = { ...prev[employeeId] };
            const updatedDateData = { ...updatedEmployeeData[date], [field]: value };

            // If status is Absent, clear times
            if (field === 'status' && value === 'A') {
                updatedDateData.inTime = '';
                updatedDateData.outTime = '';
            }

            updatedEmployeeData[date] = updatedDateData;
            return {
                ...prev,
                [employeeId]: updatedEmployeeData
            };
        });
    };
    
    const handleSaveChanges = () => {
        onUpdateAttendance(selectedMonth, monthlyData);
        alert("Attendance saved!");
    };
    
    const handleDownloadAttendancePdf = () => {
        const [year, month] = selectedMonth.split('-');
        const monthName = new Date(Number(year), Number(month) - 1, 1).toLocaleString('default', { month: 'long' });
        const title = `${t('attendance')} Report - ${monthName} ${year}`;

        const bodyHTML = employees.map(emp => {
            let presentCount = 0;
            let absentCount = 0;
            let halfDayCount = 0;
            
            const dailyRows = Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
                const dateStr = `${selectedMonth}-${String(day).padStart(2, '0')}`;
                const dayData = monthlyData[emp.id]?.[dateStr] || { status: '', inTime: '', outTime: '' };
                let statusClass = '';
                switch(dayData.status) {
                    case 'P':
                        presentCount++;
                        statusClass = 'status-p';
                        break;
                    case 'A':
                        absentCount++;
                        statusClass = 'status-a';
                        break;
                    case 'HD':
                        halfDayCount++;
                        statusClass = 'status-hd';
                        break;
                }
                
                const formattedDate = new Date(dateStr).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
                
                return `
                    <tr>
                        <td>${formattedDate}</td>
                        <td class="${statusClass}">${dayData.status || '-'}</td>
                        <td>${dayData.inTime || '-'}</td>
                        <td>${dayData.outTime || '-'}</td>
                    </tr>
                `;
            }).join('');

            return `
                <div class="employee-record">
                    <h3>${emp.name}</h3>
                    <div class="summary">
                        <span><strong>Present:</strong> ${presentCount}</span>
                        <span><strong>Absent:</strong> ${absentCount}</span>
                        <span><strong>Half Days:</strong> ${halfDayCount}</span>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Status</th>
                                <th>${t('inTime')}</th>
                                <th>${t('outTime')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${dailyRows}
                        </tbody>
                    </table>
                </div>
            `;
        }).join('');

        const legendHTML = `
            <div class="legend">
                <h4>Legend</h4>
                <p><span class="box status-p"></span> Present</p>
                <p><span class="box status-a"></span> Absent</p>
                <p><span class="box status-hd"></span> Half Day</p>
            </div>
        `;

        const printableContent = `
            <html>
                <head>
                    <title>${title}</title>
                    <style>
                        @media print {
                            @page {
                                size: A4 portrait; /* Changed to portrait */
                                margin: 20px;
                            }
                        }
                        body { 
                            font-family: 'Poppins', sans-serif; 
                            font-size: 10px;
                        }
                        h2 { 
                            font-family: 'Poppins', sans-serif;
                            text-align: center;
                            margin-bottom: 15px;
                            font-size: 16px;
                        }
                        h3 {
                            font-size: 14px;
                            margin: 15px 0 5px 0;
                            padding-bottom: 5px;
                            border-bottom: 1px solid #ccc;
                        }
                        .employee-record {
                            page-break-inside: avoid;
                            margin-bottom: 20px;
                        }
                        table { 
                            width: 100%; 
                            border-collapse: collapse; 
                            margin-top: 5px;
                        }
                        th, td { 
                            border: 1px solid #ccc; 
                            padding: 5px; 
                            text-align: left; 
                        }
                        th { 
                            background-color: #f2f2f2;
                            font-weight: 600;
                        }
                        td:nth-child(1) { width: 40%; } /* Date */
                        td:nth-child(2) { text-align: center; font-weight: bold; width: 15%; } /* Status */
                        td:nth-child(3), td:nth-child(4) { text-align: center; width: 22.5%; } /* In/Out Time */
                        
                        .status-p { color: #2e7d32; }
                        .status-a { color: #d32f2f; }
                        .status-hd { color: #f9a825; }

                        .summary {
                            display: flex;
                            gap: 15px;
                            font-size: 11px;
                            margin-bottom: 10px;
                        }
                        .legend {
                            margin-top: 15px;
                            font-size: 12px;
                            border-top: 1px dashed #ccc;
                            padding-top: 10px;
                        }
                        .legend h4 { margin: 0 0 5px 0; }
                        .legend p { margin: 2px 0; display: flex; align-items: center; }
                        .legend .box {
                            display: inline-block;
                            width: 12px;
                            height: 12px;
                            margin-right: 6px;
                            border: 1px solid #ccc;
                        }
                        .legend .status-p { background-color: #e8f5e9; }
                        .legend .status-a { background-color: #ffebee; }
                        .legend .status-hd { background-color: #fffde7; }
                    </style>
                </head>
                <body>
                    <h2>${title}</h2>
                    ${bodyHTML}
                    ${legendHTML}
                </body>
            </html>`;
            
        const printWindow = window.open('', '_blank');
        printWindow.document.write(printableContent);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
            printWindow.print();
        }, 500);
    };

    const renderTableHeaders = () => {
        const dayHeaders = [];
        const subHeaders = [];

        for (let day = 1; day <= daysInMonth; day++) {
            dayHeaders.push(<th key={`day-${day}`} colSpan={3}>{day}</th>);
            subHeaders.push(<th key={`status-${day}`}>S</th>);
            subHeaders.push(<th key={`in-${day}`}>{t('inTime')}</th>);
            subHeaders.push(<th key={`out-${day}`}>{t('outTime')}</th>);
        }

        return (
            <>
                <tr>
                    <th rowSpan={2} className="sticky-col">{t('employee')}</th>
                    {dayHeaders}
                </tr>
                <tr>
                    {subHeaders}
                </tr>
            </>
        );
    };

    const renderTableBody = () => {
        return employees.map(emp => (
            <tr key={emp.id}>
                <td className="sticky-col">{emp.name}</td>
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).flatMap(day => {
                    const dateStr = `${selectedMonth}-${String(day).padStart(2, '0')}`;
                    const dayData = monthlyData[emp.id]?.[dateStr] || { status: '', inTime: '', outTime: '' };
                    const isAbsent = dayData.status === 'A';
                    return [
                        <td key={`${day}-status`} className="attendance-cell status-cell">
                            <select 
                                value={dayData.status}
                                onChange={(e) => handleAttendanceChange(emp.id, dateStr, 'status', e.target.value)}
                                className={`input sheet-input attendance-select status-${dayData.status.toLowerCase()}`}
                                aria-label={`Attendance for ${emp.name} on day ${day}`}
                            >
                                <option value="">-</option>
                                <option value="P">P</option>
                                <option value="A">A</option>
                                <option value="HD">HD</option>
                            </select>
                        </td>,
                        <td key={`${day}-in`} className="attendance-cell time-cell">
                            <input
                                type="time"
                                value={dayData.inTime}
                                onChange={(e) => handleAttendanceChange(emp.id, dateStr, 'inTime', e.target.value)}
                                className="input sheet-input time-input"
                                disabled={isAbsent}
                                aria-label={`In time for ${emp.name} on day ${day}`}
                            />
                        </td>,
                        <td key={`${day}-out`} className="attendance-cell time-cell">
                             <input
                                type="time"
                                value={dayData.outTime}
                                onChange={(e) => handleAttendanceChange(emp.id, dateStr, 'outTime', e.target.value)}
                                className="input sheet-input time-input"
                                disabled={isAbsent}
                                aria-label={`Out time for ${emp.name} on day ${day}`}
                            />
                        </td>
                    ];
                })}
            </tr>
        ));
    };

    return (
        <>
            <div className="tab-content-header">
                <div className="form-group" style={{ marginBottom: 0, marginRight: 'auto', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div>
                        <label htmlFor="month-select" style={{ marginRight: '0.5rem' }}>{t('selectMonth')}:</label>
                        <input type="month" id="month-select" className="input" value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)} />
                    </div>
                    <div className="attendance-legend">
                        <span>P: Present</span>
                        <span>A: Absent</span>
                        <span>HD: Half Day</span>
                    </div>
                </div>
                <button className="btn btn-primary" onClick={handleDownloadAttendancePdf}>{t('downloadMonthlyReport')}</button>
                <button className="btn btn-primary" onClick={handleSaveChanges}>{t('saveChanges')}</button>
            </div>
             <div className="table-container sheet-table monthly-attendance-table">
                <table>
                    <thead>{renderTableHeaders()}</thead>
                    <tbody>
                        {employees.length > 0 ? renderTableBody() : <tr><td colSpan={(daysInMonth * 3) + 1} style={{ textAlign: 'center' }}>{t('noResultsFound')}</td></tr>}
                    </tbody>
                </table>
            </div>
        </>
    );
};


const BusinessManagementDashboard = ({
    distributor,
    purchases, expenses, onAddPurchase, onDeletePurchase, onAddExpense, onDeleteExpense,
    employees, salaries, attendance, onAddEmployee, onDeleteEmployee, onUpdateSalaryStatus, onUpdateAttendance
}) => {
    const { t } = useContext(LanguageContext);
    const [activeTab, setActiveTab] = useState('purchases');

    const renderContent = () => {
        switch (activeTab) {
            case 'purchases':
                return <PurchaseManagement purchases={purchases} onAddPurchase={onAddPurchase} onDeletePurchase={onDeletePurchase} />;
            case 'expenses':
                return <ExpenseManagement expenses={expenses} onAddExpense={onAddExpense} onDeleteExpense={onDeleteExpense} />;
            case 'employees':
                return <EmployeeManagement employees={employees} onAddEmployee={onAddEmployee} onDeleteEmployee={onDeleteEmployee} />;
            case 'salaries':
                return <SalarySheet employees={employees} salaries={salaries} attendance={attendance} onUpdateSalaryStatus={onUpdateSalaryStatus} distributorName={distributor.name} />;
            case 'attendance':
                return <AttendanceSheet employees={employees} attendance={attendance} onUpdateAttendance={onUpdateAttendance} />;
            default:
                return null;
        }
    };

    const subTabs = {
        purchases: t('purchases'),
        expenses: t('expenses'),
        employees: t('employees'),
        salaries: t('salarySheet'),
        attendance: t('attendance'),
    };

    return (
        <>
            <div className="tabs-container nested-tabs">
                {Object.entries(subTabs).map(([key, value]) => (
                    <button
                        key={key}
                        className={`tab-button ${activeTab === key ? 'active' : ''}`}
                        onClick={() => setActiveTab(key)}
                    >
                        {value}
                    </button>
                ))}
            </div>
            {renderContent()}
        </>
    );
};


// FIX: This new component fixes a conditional hook call violation.
const CustomersSellersTabContent = ({
    distributorData,
    onGenerateInvoice,
    setIsAddCustomerModalOpen,
    setIsAddSellerModalOpen,
    openDeleteCustomerDialog,
    openDeleteSellerDialog,
}) => {
    const { t } = useContext(LanguageContext);
    const [nestedTab, setNestedTab] = useState('customers');

    return (
        <>
            <div className="tabs-container nested-tabs">
                <button className={`tab-button ${nestedTab === 'customers' ? 'active' : ''}`} onClick={() => setNestedTab('customers')}>{t('customerManagement')}</button>
                <button className={`tab-button ${nestedTab === 'sellers' ? 'active' : ''}`} onClick={() => setNestedTab('sellers')}>{t('sellerManagement')}</button>
            </div>
            {nestedTab === 'customers' && (
                <>
                    <div className="tab-content-header"><button className="btn btn-primary" onClick={() => setIsAddCustomerModalOpen(true)}>{t('addNewCustomer')}</button></div>
                    <CustomerList customers={distributorData.customers} sellers={distributorData.sellers} openDeleteDialog={openDeleteCustomerDialog} />
                </>
            )}
            {nestedTab === 'sellers' && (
                <>
                    <div className="tab-content-header"><button className="btn btn-primary" onClick={() => setIsAddSellerModalOpen(true)}>{t('addNewSeller')}</button></div>
                    <SellerManagement orders={distributorData.orders} sellers={distributorData.sellers} openDeleteDialog={openDeleteSellerDialog} onGenerateInvoice={onGenerateInvoice} />
                </>
            )}
        </>
    );
};


const DistributorDashboard = ({ user, appData, onAddCustomer, onAddSeller, onUpdateStatus, onDeleteCustomer, onDeleteSeller, onUpdateStock, onAddPurchase, onDeletePurchase, onAddExpense, onDeleteExpense, onAddEmployee, onDeleteEmployee, onUpdateSalaryStatus, onUpdateAttendance }) => {
  const { t } = useContext(LanguageContext);
  const [invoiceContext, setInvoiceContext] = useState({ show: false, seller: null });
  const [activeTab, setActiveTab] = useState('orders');
  const [isAddCustomerModalOpen, setIsAddCustomerModalOpen] = useState(false);
  const [isAddSellerModalOpen, setIsAddSellerModalOpen] = useState(false);
  const [dialog, setDialog] = useState({ show: false, type: '', data: null });
  const [searchTerm, setSearchTerm] = useState("");

  const distributorDetails = appData.distributors.find(d => d.id === user.id);
  
  const distributorData = useMemo(() => ({
    customers: appData.customers.filter(c => c.distributorId === user.id),
    sellers: appData.sellers.filter(s => s.distributorId === user.id),
    orders: appData.allOrders.filter(o => o.customer?.distributorId === user.id),
    purchases: appData.purchases.filter(p => p.distributorId === user.id),
    expenses: appData.expenses.filter(e => e.distributorId === user.id),
    employees: appData.employees.filter(e => e.distributorId === user.id),
    salaries: appData.salaries.filter(s => s.distributorId === user.id),
    attendance: appData.attendance.filter(a => a.distributorId === user.id),
  }), [appData, user.id]);
  
  const fulfilledOrders = useMemo(() => distributorData.orders.filter(o => o.status === 'Fulfilled'), [distributorData.orders]);
  const dailyRevenue = useMemo(() => fulfilledOrders.reduce((sum, o) => sum + (o.quantity * o.pricePerBottle), 0), [fulfilledOrders]);

  const openDialog = (type, data) => setDialog({ show: true, type, data });
  const closeDialog = () => setDialog({ show: false, type: '', data: null });

  const handleConfirmDialog = () => {
    const { type, data } = dialog;
    if (type === 'deleteCustomer') {
        onDeleteCustomer(data);
    } else if (type === 'deleteSeller') {
        onDeleteSeller(data);
    }
    closeDialog();
  };

  if (!distributorDetails) {
    return <p>Loading distributor data...</p>;
  }

  const operationalMetrics = [
      { label: t('activeCustomers'), value: distributorData.customers.length },
      { label: t('incomingOrders'), value: distributorData.orders.filter(o => o.status === 'Pending').length },
      { label: t('currentStock'), value: distributorDetails.stock.toLocaleString() },
      { label: t('dailyRevenue'), value: `₹${dailyRevenue.toFixed(2)}` },
  ];
  
  const handleGenerateSellerInvoice = (seller) => {
    setInvoiceContext({ show: true, seller: seller });
  };

  const isSellerInvoice = !!invoiceContext.seller;
  const ordersForInvoice = isSellerInvoice
    ? fulfilledOrders.filter(o => o.customer?.sellerId === invoiceContext.seller.id)
    : fulfilledOrders;
  const invoiceTitle = isSellerInvoice
    ? `Daily Invoice for Seller: ${invoiceContext.seller.name}`
    : t('invoiceTitle');

  const renderTabContent = () => {
    const lowercasedSearchTerm = searchTerm.toLowerCase();
    const hasSearch = lowercasedSearchTerm.length > 0;

    switch(activeTab) {
        case 'orders': {
            const filteredOrders = hasSearch
                ? distributorData.orders.filter(o => {
                    const seller = distributorData.sellers.find(s => s.id === o.customer?.sellerId);
                    return (
                        o.id.toLowerCase().includes(lowercasedSearchTerm) ||
                        o.customer?.name.toLowerCase().includes(lowercasedSearchTerm) ||
                        (seller && seller.name.toLowerCase().includes(lowercasedSearchTerm))
                    );
                  })
                : distributorData.orders;
            return <OrderManagement orders={filteredOrders} onUpdateStatus={onUpdateStatus} sellers={distributorData.sellers} />;
        }
        case 'customersSellers': {
            const filteredCustomers = hasSearch
                ? distributorData.customers.filter(c =>
                    c.name.toLowerCase().includes(lowercasedSearchTerm) ||
                    c.id.toLowerCase().includes(lowercasedSearchTerm) ||
                    String(c.phone).includes(lowercasedSearchTerm)
                  )
                : distributorData.customers;

            const filteredSellers = hasSearch
                ? distributorData.sellers.filter(s =>
                    s.name.toLowerCase().includes(lowercasedSearchTerm) ||
                    s.id.toLowerCase().includes(lowercasedSearchTerm)
                  )
                : distributorData.sellers;

            return <CustomersSellersTabContent
                distributorData={{
                  ...distributorData,
                  customers: filteredCustomers,
                  sellers: filteredSellers,
                }}
                onGenerateInvoice={handleGenerateSellerInvoice}
                setIsAddCustomerModalOpen={setIsAddCustomerModalOpen}
                setIsAddSellerModalOpen={setIsAddSellerModalOpen}
                openDeleteCustomerDialog={(customer) => openDialog('deleteCustomer', customer)}
                openDeleteSellerDialog={(seller) => openDialog('deleteSeller', seller)}
            />
        }
        case 'business': {
            const filteredEmployees = hasSearch
                ? distributorData.employees.filter(e =>
                    e.name.toLowerCase().includes(lowercasedSearchTerm) ||
                    e.id.toLowerCase().includes(lowercasedSearchTerm)
                  )
                : distributorData.employees;

            return <BusinessManagementDashboard
                distributor={distributorDetails}
                purchases={distributorData.purchases} 
                expenses={distributorData.expenses} 
                employees={filteredEmployees}
                salaries={distributorData.salaries}
                attendance={distributorData.attendance}
                onAddPurchase={onAddPurchase} 
                onDeletePurchase={onDeletePurchase} 
                onAddExpense={onAddExpense}
                onDeleteExpense={onDeleteExpense}
                onAddEmployee={onAddEmployee}
                onDeleteEmployee={onDeleteEmployee}
                onUpdateSalaryStatus={onUpdateSalaryStatus}
                onUpdateAttendance={onUpdateAttendance}
            />;
        }
        case 'stock':
            return <div className="stock-payment-grid">
                <StockManagementForm 
                    distributorId={user.id}
                    currentStock={distributorDetails.stock}
                    onUpdateStock={onUpdateStock}
                />
                {distributorDetails.paymentQRCode && (
                  <div className="payment-qr-container-large">
                     <h5>{t('platformPayments')}</h5>
                     <img src={distributorDetails.paymentQRCode} alt="Payment QR Code" />
                     <p>{t('scanToPay')}</p>
                  </div>
                )}
            </div>;
        default:
            return null;
    }
  };

  const tabs = {
      orders: t('orderManagement'),
      customersSellers: t('customersAndSellers'),
      business: t('businessManagement'),
      stock: t('stockManagement'),
  };

  return (
    <>
      <h2>{t('distributorDashboard')} - {user.name}</h2>
       <section className="card distributor-overview" style={{ animationDelay: '100ms' }}>
            <div className="distributor-metrics">
              {operationalMetrics.map((metric, index) => (
                  <div className="metric" key={index}>
                      <h4>{metric.value}</h4>
                      <p>{metric.label}</p>
                  </div>
              ))}
            </div>
            <div className="distributor-actions">
              <button className="btn btn-primary" onClick={() => setInvoiceContext({ show: true, seller: null })}>{t('generateTotalInvoice')}</button>
            </div>
      </section>
      
      <section className="card tabbed-content-card" style={{ animationDelay: '200ms', padding: '0' }}>
          <div className="card-header">
              <div className="tabs-container" style={{padding: '0', margin: '0', borderBottom: 'none', flexGrow: 1}}>
                  {Object.entries(tabs).map(([key, value]) => (
                      <button
                          key={key}
                          className={`tab-button ${activeTab === key ? 'active' : ''}`}
                          onClick={() => setActiveTab(key)}
                      >
                          {value}
                      </button>
                  ))}
              </div>
               <div className="search-container">
                  <input
                      type="search"
                      placeholder={t('searchPlaceholder')}
                      className="input"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                  />
              </div>
          </div>

          <div className="tab-content">
              {renderTabContent()}
          </div>
      </section>
      
      <FormDialog 
        show={isAddCustomerModalOpen} 
        onClose={() => setIsAddCustomerModalOpen(false)} 
        title={t('addNewCustomer')}
      >
        <AddCustomerForm 
            sellers={distributorData.sellers} 
            distributorId={user.id} 
            onAddCustomer={onAddCustomer} 
            onSuccess={() => setIsAddCustomerModalOpen(false)}
        />
      </FormDialog>
      
      <FormDialog 
        show={isAddSellerModalOpen} 
        onClose={() => setIsAddSellerModalOpen(false)} 
        title={t('addNewSeller')}
      >
        <AddSellerForm 
            distributorId={user.id} 
            onAddSeller={onAddSeller} 
            onSuccess={() => setIsAddSellerModalOpen(false)}
        />
      </FormDialog>

      <InvoiceDialog 
        show={invoiceContext.show} 
        onClose={() => setInvoiceContext({ show: false, seller: null })}
        title={invoiceTitle}
        distributor={distributorDetails}
        orders={ordersForInvoice}
        seller={invoiceContext.seller}
        allData={{ sellers: distributorData.sellers }}
      />
      <ConfirmationDialog
        show={dialog.show}
        onClose={closeDialog}
        onConfirm={handleConfirmDialog}
        title={t('confirmDelete')}
      >
        {dialog.type === 'deleteCustomer' && (
          <p>Are you sure you want to delete customer "{dialog.data?.name}"?</p>
        )}
        {dialog.type === 'deleteSeller' && (
          <p>Are you sure you want to delete seller "{dialog.data?.name}"? This will also delete all their assigned customers.</p>
        )}
      </ConfirmationDialog>
    </>
  );
};

const CustomerDashboard = ({ user, customers, sellers, allOrders, onPlaceOrder }) => {
    const { t } = useContext(LanguageContext);
    const [quantity, setQuantity] = useState("10");
    
    const customerDetails = useMemo(() => customers.find(c => c.id === user.id), [customers, user.id]);
    const sellerDetails = useMemo(() => sellers.find(s => s.id === customerDetails?.sellerId), [sellers, customerDetails]);
    const customerOrders = useMemo(() => allOrders
        .filter(o => o.customer?.id === user.id)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()), [allOrders, user.id]);

    if (!customerDetails) {
        return <p>Error: Could not find customer details.</p>;
    }
    
    const handleOrderSubmit = (e) => {
        e.preventDefault();
        if (Number(quantity) <= 0) {
            alert("Quantity must be a positive number.");
            return;
        }
        // FIX: (line 2012) Ensure quantity passed to onPlaceOrder is a number.
        onPlaceOrder(Number(quantity), customerDetails);
        setQuantity("10"); // Reset to default
        alert(t('orderPlacedSuccessfully'));
    };

    return (
        <>
            <h2>{t('welcomeCustomer')} {user.name}</h2>
            <section className="grid grid-cols-3" style={{ alignItems: 'flex-start' }}>
                <div className="card customer-info-card" style={{ animationDelay: '100ms' }}>
                    <h4>{t('yourPrice')}</h4>
                    <p className="price-display">₹{customerDetails.pricePerBottle.toFixed(2)}</p>
                </div>
                <div className="card customer-info-card" style={{ animationDelay: '200ms' }}>
                    <h4>{t('assignedSeller')}</h4>
                    <p>{sellerDetails ? sellerDetails.name : 'N/A'}</p>
                </div>
                <div className="card" style={{ animationDelay: '300ms' }}>
                    <div className="card-header"><h3>{t('placeNewOrder')}</h3></div>
                    <form onSubmit={handleOrderSubmit}>
                        <div className="form-group">
                            <label htmlFor="quantity">{t('quantity')}</label>
                            <input
                                id="quantity"
                                type="number"
                                className="input"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                min="1"
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary btn-full">{t('placeOrder')}</button>
                    </form>
                </div>
            </section>
            
            <section className="card" style={{ marginTop: '1.5rem', animationDelay: '400ms' }}>
                <div className="card-header"><h3>{t('orderHistory')}</h3></div>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>{t('orderId')}</th>
                                <th>{t('orderDate')}</th>
                                <th>{t('quantity')}</th>
                                <th>{t('totalPrice')}</th>
                                <th>{t('status')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customerOrders.length > 0 ? customerOrders.map((order, index) => (
                                <tr key={order.id} style={{ animationDelay: `${index * 50}ms` }}>
                                    <td>{order.id}</td>
                                    <td>{new Date(order.date).toLocaleDateString()}</td>
                                    <td>{order.quantity}</td>
                                    <td>₹{(order.quantity * order.pricePerBottle).toFixed(2)}</td>
                                    <td>
                                        <span className={`status-pill ${order.status.toLowerCase()}`}>
                                            {t(order.status.toLowerCase() as keyof typeof translations.en)}
                                        </span>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} style={{ textAlign: 'center' }}>{t('noOrders')}</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </>
    );
};

const AIAssistantModal = ({ show, onClose, dataContext }) => {
    const { t } = useContext(LanguageContext);
    const [messages, setMessages] = useState([]);
    const [userInput, setUserInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);
    
    useEffect(() => {
        if(show) {
            // Reset state when modal opens
            setMessages([]);
            setUserInput("");
            setIsLoading(false);
        }
    }, [show]);

    const handleSendMessage = async (query) => {
        if (!query.trim()) return;

        const newUserMessage = { sender: 'user', text: query };
        setMessages(prev => [...prev, newUserMessage]);
        setUserInput("");
        setIsLoading(true);

        try {
            const aiResponse = await getAIResponseForQuery(query, dataContext);
            const newAiMessage = { sender: 'ai', text: aiResponse };
            setMessages(prev => [...prev, newAiMessage]);
        } catch (error) {
            console.error("AI Assistant Error:", error);
            const errorMessage = { sender: 'ai', text: `Sorry, I encountered an error: ${error.message}` };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const suggestedPrompts = [
        "Who is the top performing distributor?",
        "List all pending orders.",
        "How much platform revenue was generated today?",
        "Summarize today's sales performance."
    ];
    
    if (!show) return null;

    return (
        <div className="ai-modal-overlay" onClick={onClose}>
            <div className="ai-modal-content" onClick={e => e.stopPropagation()}>
                <div className="ai-modal-header">
                    <h3>AI Management Assistant</h3>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>
                <div className="ai-chat-container">
                    {messages.length === 0 && !isLoading ? (
                         <div className="ai-suggestions">
                            <h4>Ask me anything about your data:</h4>
                            <ul>
                                {suggestedPrompts.map((prompt, i) => (
                                    <li key={i}>
                                        <button onClick={() => handleSendMessage(prompt)}>{prompt}</button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ) : (
                        <div className="ai-chat-window">
                            {messages.map((msg, index) => (
                                <div key={index} className={`chat-message ${msg.sender}-message`}>
                                    <p>{msg.text}</p>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="chat-message ai-message">
                                    <div className="typing-indicator">
                                        <span></span><span></span><span></span>
                                    </div>
                                </div>
                            )}
                            <div ref={chatEndRef} />
                        </div>
                    )}
                </div>
                <div className="ai-chat-input-area">
                    <input
                        type="text"
                        className="input"
                        placeholder="Ask about distributors, orders, sales..."
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSendMessage(userInput)}
                        disabled={isLoading}
                    />
                    <button className="btn btn-primary" onClick={() => handleSendMessage(userInput)} disabled={isLoading}>
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
};

const Footer = () => (
    <footer className="app-footer">
      <p>© 2024 Digital Store. All rights reserved. Developed and designed by Digital Store.</p>
    </footer>
);

// --- Data Seeding --- //
const getInitialData = () => ({
    distributors: [],
    sellers: [],
    customers: [],
    allOrders: [],
    purchases: [],
    expenses: [],
    employees: [],
    salaries: [],
    attendance: [],
});


const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAIAssistantModalOpen, setIsAIAssistantModalOpen] = useState(false);
  const [appData, setAppData] = useState(getInitialData());
  const { t } = useContext(LanguageContext);

  const handleLogin = ({ role, id }) => {
    let user = null;
    if (role === 'admin') {
      if (id.toLowerCase() === 'pankajrajbanshi140@gmail.com') {
        user = { id, name: 'Platform Admin', role: 'admin' };
      }
    } else if (role === 'distributor') {
      user = appData.distributors.find(d => d.id === id);
      if (user?.status === 'blocked') {
          alert(t('accountBlockedError'));
          return false;
      }
      if (user) user = { ...user, role: 'distributor'};
    } else if (role === 'customer') {
      // FIX: (line 2086) Compare phone number as a string.
      user = appData.customers.find(c => String(c.phone) === id);
      if (user) user = { ...user, role: 'customer'};
    }

    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };
  
  const handleAddDistributor = (newDistributor) => {
    setAppData(prev => ({ ...prev, distributors: [...prev.distributors, newDistributor] }));
  };

  const onToggleDistributorStatus = (distributorId, newStatus) => {
    setAppData(prev => ({
      ...prev,
      distributors: prev.distributors.map(d =>
        d.id === distributorId ? { ...d, status: newStatus } : d
      ),
    }));
  };
  
  const handleDeleteDistributor = (distributor) => {
    setAppData(prev => {
        const sellersToDelete = prev.sellers.filter(s => s.distributorId === distributor.id).map(s => s.id);
        return {
            ...prev,
            distributors: prev.distributors.filter(d => d.id !== distributor.id),
            sellers: prev.sellers.filter(s => s.distributorId !== distributor.id),
            customers: prev.customers.filter(c => !sellersToDelete.includes(c.sellerId)),
             allOrders: prev.allOrders.filter(o => o.customer?.distributorId !== distributor.id),
        };
    });
  };
  
  const handleAddSeller = (newSeller) => {
     setAppData(prev => ({ ...prev, sellers: [...prev.sellers, newSeller] }));
  };

  const handleDeleteSeller = (seller) => {
    setAppData(prev => ({
        ...prev,
        sellers: prev.sellers.filter(s => s.id !== seller.id),
        customers: prev.customers.filter(c => c.sellerId !== seller.id),
    }));
  };
  
  const handleAddCustomer = (newCustomer) => {
      setAppData(prev => ({...prev, customers: [...prev.customers, newCustomer]}));
  };
  
  const handleDeleteCustomer = (customer) => {
    setAppData(prev => ({
        ...prev,
        customers: prev.customers.filter(c => c.id !== customer.id),
    }));
  };
  
  const handleUpdateStock = (distributorId, quantityToAdd) => {
      setAppData(prev => ({
          ...prev,
          distributors: prev.distributors.map(d =>
              d.id === distributorId ? { ...d, stock: d.stock + quantityToAdd } : d
          ),
      }));
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setAppData(prev => {
        const order = prev.allOrders.find(o => o.id === orderId);
        if (!order) {
            console.warn(`Order with ID ${orderId} not found.`);
            return prev;
        }

        // Perform stock check only when fulfilling an order
        if (newStatus === 'Fulfilled') {
            const distributor = prev.distributors.find(d => d.id === order.customer.distributorId);
            if (!distributor || distributor.stock < order.quantity) {
                alert(t('insufficientStock'));
                return prev; // Abort the state update
            }
        }
        
        // Update the order's status
        const updatedOrders = prev.allOrders.map(o =>
            o.id === orderId ? { ...o, status: newStatus } : o
        );
        
        let updatedDistributors = prev.distributors;
        // If the order was fulfilled, update the distributor's stock and sales count
        if (newStatus === 'Fulfilled') {
            updatedDistributors = prev.distributors.map(d => {
                if (d.id === order.customer.distributorId) {
                    return {
                        ...d,
                        stock: d.stock - order.quantity,
                        bottlesSold: d.bottlesSold + order.quantity
                    };
                }
                return d;
            });
        }
        
        return { ...prev, allOrders: updatedOrders, distributors: updatedDistributors };
    });
  };
  
   const handlePlaceOrder = (quantity, customer) => {
    const newOrder = {
      id: `ORD-${String(Date.now()).slice(-6)}`,
      customer,
      quantity,
      pricePerBottle: customer.pricePerBottle,
      date: new Date().toISOString(),
      status: 'Pending',
    };
    setAppData(prev => ({...prev, allOrders: [newOrder, ...prev.allOrders]}));
  };

  // New Handlers for Distributor Dashboard
  const handleAddPurchase = (purchaseData) => {
    const newPurchase = {
        id: `PUR-${String(Date.now()).slice(-6)}`,
        distributorId: currentUser.id,
        ...purchaseData,
        // FIX: (line 2156) Ensure quantity and price are numbers.
        quantity: Number(purchaseData.quantity),
        pricePerBottle: Number(purchaseData.pricePerBottle),
    };
    setAppData(prev => ({ ...prev, purchases: [newPurchase, ...prev.purchases] }));
    // FIX: Ensure quantity being passed is a number.
    handleUpdateStock(currentUser.id, newPurchase.quantity);
  };
  const handleDeletePurchase = (purchaseId) => {
    setAppData(prev => ({ ...prev, purchases: prev.purchases.filter(p => p.id !== purchaseId) }));
  };
  const handleAddExpense = (expenseData) => {
    const newExpense = {
        id: `EXP-${String(Date.now()).slice(-6)}`,
        distributorId: currentUser.id,
        ...expenseData,
        amount: Number(expenseData.amount),
    };
    setAppData(prev => ({ ...prev, expenses: [newExpense, ...prev.expenses] }));
  };
  const handleDeleteExpense = (expenseId) => {
      setAppData(prev => ({ ...prev, expenses: prev.expenses.filter(e => e.id !== expenseId)}));
  };
  const handleAddEmployee = (employeeData) => {
    const newEmployee = {
        id: `EMP-${String(Date.now()).slice(-6)}`,
        distributorId: currentUser.id,
        ...employeeData,
        dailyRate: Number(employeeData.dailyRate),
    };
    setAppData(prev => ({ ...prev, employees: [newEmployee, ...prev.employees] }));
  };
  const handleDeleteEmployee = (employeeId) => {
      setAppData(prev => ({ ...prev, employees: prev.employees.filter(e => e.id !== employeeId)}));
  };
    const handleUpdateSalaryStatus = (salaryRecord) => {
        const newRecord = {
            id: `SAL-${salaryRecord.employeeId}-${salaryRecord.year}-${salaryRecord.month}`,
            distributorId: currentUser.id,
            ...salaryRecord
        };
        setAppData(prev => {
            const otherRecords = prev.salaries.filter(s => s.id !== newRecord.id);
            return { ...prev, salaries: [...otherRecords, newRecord] };
        });
    };
  
  const handleUpdateAttendance = (selectedMonth, monthlyAttendance) => {
      const updatedAttendanceRecords = [];
      Object.entries(monthlyAttendance).forEach(([employeeId, dailyData]) => {
          Object.entries(dailyData).forEach(([date, attendanceData]) => {
              if (attendanceData.status) { // Only save records that have been marked
                  updatedAttendanceRecords.push({
                      id: `ATT-${employeeId}-${date}`,
                      distributorId: currentUser.id,
                      employeeId,
                      date,
                      status: attendanceData.status,
                      inTime: attendanceData.inTime,
                      outTime: attendanceData.outTime,
                  });
              }
          });
      });

      setAppData(prev => {
          const otherMonthsAttendance = prev.attendance.filter(a => {
              if (a.distributorId !== currentUser.id) return true;
              const recordMonth = a.date.slice(0, 7);
              return recordMonth !== selectedMonth;
          });
          
          return { ...prev, attendance: [...otherMonthsAttendance, ...updatedAttendanceRecords] };
      });
  };


  if (loading) {
    return <SplashScreen onFinish={() => setLoading(false)} />;
  }

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }
  
  const distributorForHeader = appData.distributors.find(d => d.id === currentUser.id);

  const renderDashboard = () => {
    switch (currentUser.role) {
      case 'admin':
        return <AdminDashboard
          customers={appData.customers}
          distributors={appData.distributors}
          sellers={appData.sellers}
          allOrders={appData.allOrders}
          onAddDistributor={handleAddDistributor}
          onDeleteDistributor={handleDeleteDistributor}
          onBlockDistributor={(dist) => onToggleDistributorStatus(dist.id, 'blocked')}
          onToggleDistributorStatus={onToggleDistributorStatus}
        />;
      case 'distributor':
        return <DistributorDashboard
          user={currentUser}
          appData={appData}
          onAddCustomer={handleAddCustomer}
          onAddSeller={handleAddSeller}
          onUpdateStatus={handleUpdateOrderStatus}
          onDeleteCustomer={handleDeleteCustomer}
          onDeleteSeller={handleDeleteSeller}
          onUpdateStock={handleUpdateStock}
          onAddPurchase={handleAddPurchase}
          onDeletePurchase={handleDeletePurchase}
          onAddExpense={handleAddExpense}
          onDeleteExpense={handleDeleteExpense}
          onAddEmployee={handleAddEmployee}
          onDeleteEmployee={handleDeleteEmployee}
          onUpdateSalaryStatus={handleUpdateSalaryStatus}
          onUpdateAttendance={handleUpdateAttendance}
        />;
      case 'customer':
        return <CustomerDashboard
          user={currentUser}
          customers={appData.customers}
          sellers={appData.sellers}
          allOrders={appData.allOrders}
          onPlaceOrder={handlePlaceOrder}
        />;
      default:
        return <p>Error: Unknown user role.</p>;
    }
  };

  return (
    <LanguageProvider>
      <div className="app-container">
        <header>
          <Logo />
          <div className="header-controls">
            {currentUser.role === 'admin' && (
                <button className="btn" onClick={() => setIsAIAssistantModalOpen(true)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path><path d="M5 3v4"></path><path d="M19 17v4"></path><path d="M3 5h4"></path><path d="M17 19h4"></path></svg>
                    <span style={{marginLeft: '0.5rem'}}>AI Assistant</span>
                </button>
            )}
            <HeaderProfile user={currentUser} distributor={distributorForHeader} onLogout={handleLogout} />
          </div>
        </header>
        <main>
          {renderDashboard()}
        </main>
        <Footer />
      </div>
      <AIAssistantModal
          show={isAIAssistantModalOpen}
          onClose={() => setIsAIAssistantModalOpen(false)}
          dataContext={appData}
      />
    </LanguageProvider>
  );
};

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
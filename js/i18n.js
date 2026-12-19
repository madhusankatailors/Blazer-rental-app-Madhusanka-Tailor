const LOCALE_KEY = "blazerRentals_locale";

const translations = {
  en: {
    pageTitle: "Blazer Rental Management | Madhusanka Tailors",
    appTitle: "Blazer Rental Management",
    businessName: "Madhusanka Tailors",
    navRentals: "Rentals",
    navBilling: "Billing",
    navShoes: "Shoes",
    langEnglish: "English",
    langSinhala: "සිංහල",
    statTotalBookings: "Total Bookings",
    statActiveRentals: "Active Rentals",
    statOverdueItems: "Overdue Items",
    statTodayReturns: "Today's Returns Due",
    statTodayGoingBlazers: "Today's Going Blazers",
    statOutstandingBalance: "Outstanding Balance",
    analyticsDailySales: "Daily Sales",
    analyticsMonthlyRevenue: "Monthly Revenue",
    analyticsTopColors: "Best-selling Colors",
    analyticsOverdueRate: "Overdue Rate",
    analyticsTodaySummary: "Bookings made today",
    analyticsViewHistory: "View history →",
    analyticsHistoryLabel: "Sales History",
    analyticsDailyHistoryTitle: "Daily Sales History",
    analyticsMonthlyHistoryTitle: "Monthly Revenue History",
    analyticsDate: "Date",
    analyticsMonth: "Month",
    analyticsBookingsCount: "Bookings",
    analyticsRevenue: "Revenue",
    analyticsMonthSummary: "This month",
    analyticsColorSummary: "Most rented color",
    analyticsOverdueSummary: "Pending bookings overdue",
    analyticsNoData: "No data",
    analyticsMenuLabel: "Business Analytics",
    calendarTitle: "Rental Calendar",
    calendarSubtitle: "Pickup and return bookings at a glance",
    calendarPickup: "Pickup",
    calendarUpcoming: "Upcoming pickup",
    calendarReturn: "Return",
    calendarOverdue: "Overdue",
    calendarTodayReminderOption: "Enable WhatsApp reminder for today's pickup",
    calendarNoBookings: "No bookings for this date.",
    calendarToday: "Today",
    calendarCollapse: "Collapse calendar",
    calendarExpand: "Expand calendar",
    btnWhatsAppReminder: "WhatsApp reminder",
    whatsAppPickupReminder:
      "Hello {name}, this is a reminder that your blazer pickup is today ({date}). We will have it ready for you.\n\nIf you have already collected the blazer, please disregard this message.\n\n⚠️ Note: Please do not make normal phone calls to this number, as this line is strictly used for WhatsApp messaging only. For any inquiries, please contact us via Normal Call or WhatsApp at 0778601003.\n\nMadhusanka Tailor's, Dankotuwa",
    whatsAppReturnReminder:
      "Hello {name}, just a quick reminder that your blazer return is due today! {date}. Thank you.\n\nIf you have already returned the blazer, please disregard this message.\n\n⚠️ Note: Please do not make normal phone calls to this number, as this line is strictly used for WhatsApp messaging only. For any inquiries, please contact us via Normal Call or WhatsApp at 0778601003.\n\nMadhusanka Tailor's, Dankotuwa\n\nWe would also love to hear your feedback!\n👉 Leave us a review ⭐\nhttps://g.page/r/CWe0j4fj9KpbEBE/review",
    whatsAppOverdueReminder:
      "Hello {name}, this is a friendly reminder that your blazer return date was {date}. The blazer is now overdue, so please return it at the earliest convenience.\n\nIf you have already returned the blazer, please disregard this message.\n\n⚠️ Note: Please do not make normal phone calls to this number, as this line is strictly used for WhatsApp messaging only. For any inquiries, please contact us via Normal Call or WhatsApp at 0778601003.\n\nMadhusanka Tailor's, Dankotuwa",
    whatsAppUpcomingReminder:
      "Hello {name}, this is a reminder about your upcoming blazer booking on {date}. We look forward to seeing you.\n\nIf you have already collected the blazer, please disregard this message.\n\n⚠️ Note: Please do not make normal phone calls to this number, as this line is strictly used for WhatsApp messaging only. For any inquiries, please contact us via Normal Call or WhatsApp at 0778601003.\n\nMadhusanka Tailor's, Dankotuwa", formNewTitle: "New Rental Booking",
    formNewSubtitle: "Fill in the details below to create a new rental entry.",
    formEditTitle: "Edit Rental Booking",
    formEditSubtitle: "Editing booking for {name} (Code {code}).",
    labelCustomerName: "Customer Name",
    labelPhoneNumber: "Phone Number",
    labelPhoneNumber2: "Second Phone Number",
    labelBlazerCode: "Blazer Code",
    labelBlazers: "Blazers",
    labelColorName: "Color Name",
    labelColorType: "Color Type",
    colorLight: "Light Color",
    colorDark: "Dark Color",
    colorCustom: "Custom Price",
    labelCustomPrice: "Custom Price (Rs.)",
    placeholderCustomPrice: "Enter any price",
    labelBookingDate: "Booking Date",
    labelPickupDate: "Pickup Date",
    labelReturnDate: "Return Date",
    returnDateHint: "Auto-set to Pickup + 2 days (editable)",
    returnDialogTitle: "Confirm blazer return",
    returnDialogHelp: "Enter the date the blazer actually came back. Two cleaning days will be reserved after this date.",
    actualReturnDate: "Actual return date",
    confirmReturned: "Confirm returned",
    btnRebook: "Rebook blazer(s)",
    blazersHint:
      "Add one or more blazer codes for this customer. Total price is calculated automatically.",
    labelTotalPrice: "Total Price (Rs.)",
    labelPayment: "Payment",
    paymentFull: "Paid in Full",
    paymentFullHint: "Customer paid everything now",
    paymentAdvance: "Advance Only",
    paymentAdvanceHint: "Customer pays rest on pickup day",
    paymentUnpaid: "Not Paid",
    paymentUnpaidHint: "Pay when the blazer is returned",
    labelPaidNow: "advance money (Rs.)",
    labelPaymentStatus: "Status",
    labelBalanceOnPickup: "Balance on Pickup Day",
    paymentAllPaid: "Fully Paid",
    paymentDueShort: "due",
    paymentNotPaid: "Not paid yet",
    paymentDueOnReturn: "{amount} due when returned",
    paymentPaidSoFar: "{amount} paid so far",
    labelAdvancePaid: "Advance Paid (Rs.)",
    labelBalanceDue: "Balance Due (Rs.)",
    labelDepositType: "Deposit / ID Kept",
    labelStatus: "Status",
    labelNotes: "Additional Notes",
    notesHint: "Optional — add any extra details for this booking.",
    depositNationalId: "National ID",
    depositDrivingLicense: "Driving License",
    depositCash: "Cash Deposit",
    depositNone: "None",
    statusPending: "Pending",
    statusReturned: "Returned",
    btnSaveBooking: "Save Booking",
    btnNewBooking: "New Booking Blazer",
    btnAddBlazer: "Add Blazer",
    btnRemoveBlazer: "Remove blazer",
    btnUpdateBooking: "Update Booking",
    btnCancelEdit: "Cancel Edit",
    dashboardTitle: "Rental Dashboard",
    dashboardSubtitle: "All bookings with overdue tracking",
    searchPlaceholder: "Search code, name, phone...",
    filterDateField: "Filter by Date",
    filterBookingDate: "Booking Date",
    filterPickupDate: "Pickup Date",
    filterReturnDate: "Return Date",
    filterFromDate: "From",
    filterToDate: "To",
    btnClearFilters: "Clear Filters",
    filterAll: "All",
    filterPickupsToday: "Today Pickups",
    filterReturnsToday: "Returns Due",
    filterOverdue: "Overdue",
    filterPending: "Pending",
    filterReturned: "Returned",
    filterBalance: "Balance Due",
    toolsLabel: "Reports & Tools",
    btnExportCsv: "Export CSV / Excel",
    btnBackupData: "Download Full Backup",
    backupHint: "JSON file for records and audits.",
    restoreBackupLabel: "Restore Backup",
    restoreBackupHint: "Choose a JSON backup to preview before restoring.",
    restorePreviewLabel: "Restore Preview",
    restorePreviewTitle: "Review Backup Records",
    restorePreviewCount: "{count} booking records found.",
    restorePreviewMore: "{count} more records not shown.",
    restorePreviewChoice:
      "Choose Merge to keep existing bookings, or Replace to remove current bookings first.",
    btnRestoreMerge: "Merge with Existing",
    btnRestoreReplace: "Replace All Data",
    helpTitle: "Quick help",
    helpText:
      "Use Details to view, edit, print receipts, collect balances, or mark a booking returned.",
    mobileCardsHint: "Main booking info below — tap Details for full info",
    tableScrollHint: "Swipe horizontally to see all columns",
    emptyNoResults: "No bookings match your filters",
    emptyNoResultsSubtitle: "Try changing the search text or date range.",
    thBooking: "Booking",
    thName: "Name",
    thPhone: "Phone",
    thCode: "Code",
    thColor: "Color",
    thPickup: "Pickup",
    thReturn: "Return",
    thPrice: "Price",
    thPayment: "Payment",
    thAdvance: "Advance",
    thBalance: "Balance",
    thDeposit: "Deposit/ID",
    thNotes: "Notes",
    thDetails: "Details",
    thStatus: "Status",
    thActions: "Actions",
    badgeReturned: "Returned",
    badgeOverdue: "Overdue",
    badgeGoingToday: "Going Today",
    badgeUpcoming: "Upcoming",
    badgeDueToday: "Due Today",
    badgePending: "Pending",
    btnReturned: "Returned",
    btnCollectBalance: "Collect Balance",
    btnDownloadReceipt: "Download / Share PDF",
    btnShareWhatsApp: "Share on WhatsApp",
    btnViewDetails: "Details",
    btnEdit: "Edit",
    btnDelete: "Delete",
    emptyTitle: "No rental bookings yet",
    emptySubtitle: "Select New Booking above to create your first rental.",
    footerText: "© 2026 Madhusanka Tailor. All rights reserved.",
    placeholderFullName: "Full name",
    placeholderBlazerCode: "e.g. 01, 05",
    placeholderColorName: "e.g. Navy Blue",
    placeholderNotes:
      "e.g. needs alteration, wedding on Saturday, special instructions...",
    alertRequiredFields: "Please fill in all required fields.",
    dialogErrorTitle: "Please check the form",
    dialogConfirmTitle: "Please confirm",
    dialogOK: "OK",
    dialogConfirm: "Confirm",
    dialogCancel: "Cancel",
    dialogDelete: "Delete",
    dialogClear: "Clear",
    alertPhoneNumberInvalid: "Phone numbers must contain exactly 10 digits.",
    phoneDigitsProgress: "{count}/10 digits entered.",
    phoneDigitsValid: "10 digits ready.",
    phoneDigitsInvalid: "Use exactly 10 digits.",
    alertBlazerRequired:
      "Please enter a blazer code and color for each blazer.",
    alertAdvanceRequired: "Please enter how much the customer advance money.",
    alertAdvanceTooMuch:
      "Paid amount must be less than the total. Choose Paid in Full instead.",
    confirmDelete: "Delete booking for {name} (Code {code})?",
    loginTitle: "Sign In",
    loginSubtitle: "Sign in to access your rental data from any device.",
    labelUsername: "Username",
    labelPassword: "Password",
    placeholderUsername: "Username",
    placeholderPassword: "Password",
    btnLogin: "Sign In",
    btnLoggingIn: "Signing in...",
    btnLogout: "Logout",
    loginErrorInvalid: "Invalid username or password. Please try again.",
    loginErrorGeneric:
      "Could not sign in. Check your connection and try again.",
    loginCloudNote: "Data syncs to the cloud after login.",
    syncLoading: "Loading data...",
    offlineMode:
      "Offline mode. Changes are saved on this device and will sync when you reconnect.",
    backOnline: "Back online. Syncing your latest changes...",
    syncSaving: "Saving...",
    syncSaved: "All changes saved",
    syncError: "Sync error — check connection",
    toastBookingSaved: "Booking saved successfully.",
    toastBookingUpdated: "Booking updated successfully.",
    toastBookingDeleted: "Booking deleted successfully.",
    toastBookingReturned: "Booking marked as returned.",
    toastBalanceCollected: "Balance collected — fully advance money.",
    toastExportedCsv: "Bookings exported to CSV.",
    toastBackupCreated: "Backup file downloaded.",
    toastNoDataToExport: "No bookings available to export.",
    toastReceiptDownloaded: "Receipt downloaded successfully.",
    toastReceiptShared: "Receipt ready to share.",
    shareReceiptTitle: "Rental Receipt",
    shareReceiptText: "Rental receipt for {name}",
    shareReceiptWhatsAppText:
      "Hello {name}, your rental e-receipt is ready. Please find the PDF attached.",
    shareBillWhatsAppText:
      "Hello {name}, your bill {number} is ready. Please find the PDF attached.",
    toastWhatsAppPhoneMissing:
      "Add a customer mobile number before sharing on WhatsApp.",
    toastPdfUnavailable:
      "PDF download is unavailable. Check your internet connection and try again.",
    toastRestoreInvalid:
      "This backup file is invalid or contains no booking records.",
    toastRestoreSuccess: "Backup restored successfully.",
    confirmRestoreMerge:
      "Merge {count} backup records with your existing bookings?",
    confirmRestoreReplace:
      "Replace ALL existing bookings with {count} backup records? This cannot be undone.",
    toastSyncError: "Sync failed. Please check your connection.",
    detailModalLabel: "Booking Details",
    detailBlazerNumber: "Blazer {number}",
    emptyBlazers: "No blazers listed.",
    btnBilling: "+ Billing",
    btnShoes: "+ Shoe Sales & Stock",
    billingPageTitle: "Billing | Madhusanka Tailors",
    billingAppTitle: "Digital Billing",
    billingBackRentals: "Rental Management",
    billingStatBills: "Saved Bills",
    billingStatCustomers: "Customer Profiles",
    billingStatTotal: "Total Billed",
    billingStatAdvance: "Total Received",
    billingStatBalance: "Outstanding Balance",
    billingNewBill: "New Bill",
    billingEditBill: "Edit Bill {number}",
    billingFormHint: "Enter the bill details. Bill number is entered manually.",
    billingClearForm: "Clear & Start New",
    billingBillNo: "Bill No.",
    billingBillNoPlaceholder: "Enter bill number",
    billingBillDate: "Bill Date",
    billingCustomerName: "Customer Name",
    billingCustomerPlaceholder: "Enter customer name",
    billingTelephone: "Telephone No.",
    billingTelephoneCustomerId: "Telephone No. / Customer ID",
    billingPhoneCustomerHint:
      "Optional. The same phone number automatically links bills to one customer profile.",
    billingReceivedDate: "Received Date",
    billingDeliveryDate: "Delivery / Return Date",
    billingAdvance: "Advance Amount (Rs.)",
    billingPaymentStatus: "Payment Status",
    billingPaymentUnpaid: "Not Paid",
    billingPaymentAdvance: "Advance / Part Paid",
    billingPaymentFull: "Paid in Full",
    billingPaidAmount: "Paid Amount (Rs.)",
    billingPaidShort: "Paid",
    billingPaymentUnpaidHint:
      "Nothing has been paid yet. The full total remains due.",
    billingPaymentAdvanceHint:
      "Enter the amount received now. The remaining balance is calculated automatically.",
    billingPaymentFullHint:
      "The full bill total is marked as paid automatically.",
    billingCollectBalance: "Collect Balance",
    billingConfirmCollectBalance:
      "Collect {amount} for bill {number} and mark it Paid in Full?",
    billingToastBalanceCollected:
      "Balance collected. Bill is now Paid in Full.",
    billingOtherItemName: "Other item name",
    billingOtherItemPlaceholder: "Type custom item name...",
    billingAddItemHint:
      "Each selection adds a new line. Select Other as many times as needed.",
    billingRemoveItem: "Remove",
    billingItemAction: "Action",
    billingItems: "Bill Items",
    billingItemsHint:
      "Add items one by one. They will appear on the bill in the same order you add them.",
    billingSelectItem: "1. Select an item to add",
    billingSelectItemPlaceholder: "Choose item to add...",
    billingSelectedItems: "Added Items (Bill Order)",
    billingNoSelectedItems: "No items added yet. Select an item above.",
    billingItem: "Item",
    billingQty: "Qty",
    billingUnitPrice: "Unit Price (Rs.)",
    billingAmount: "Amount (Rs.)",
    billingTotal: "Total Amount",
    billingAdvanceShort: "Advance",
    billingBalance: "Balance",
    billingSave: "Save Bill",
    billingSavePreview: "Save & Preview",
    billingUpdate: "Update Bill",
    billingUpdatePreview: "Update & Preview",
    billingSavingNow: "Saving...",
    billingUpdatingNow: "Updating...",
    billingCustomerProfiles: "Customer Profiles",
    billingCustomerProfilesHint:
      "Phone number is the Customer ID. Bills with the same phone number stay together in one profile.",
    billingCustomerSearchPlaceholder: "Search customer name or phone...",
    billingCustomerEmpty: "No customer profiles yet.",
    billingCustomerEmptyHint:
      "Save a bill with a phone number to create a customer profile automatically.",
    billingCustomerNoMatch: "No customer profile matches your search.",
    billingCustomerNoMatchHint: "Try another customer name or phone number.",
    billingCustomerId: "Customer ID / Phone",
    billingCustomerProfile: "Customer Profile",
    billingBillsCount: "Bills",
    billingAllBillsTotal: "All Bills Total",
    billingLastBill: "Last Bill",
    billingViewBillHistory: "Tap to view all bills",
    billingViewBills: "View Bills",
    billingBillHistory: "Bill History",
    billingShowingRange: "Showing {from}-{to} of {total}",
    billingPrevious: "Previous",
    billingNext: "Next",
    billingOneBill: "1 Bill",
    billingManyBills: "{count} Bills",
    billingUnknownCustomer: "Unknown Customer",
    billingSavedBills: "Saved Bills",
    billingSavedHint:
      "Cloud-synced bills can be previewed, edited, downloaded, or deleted.",
    billingSearchPlaceholder: "Search bill no, customer, phone...",
    billingEmpty: "No saved bills yet.",
    billingEmptyHint: "Create your first bill using the form above.",
    billingActions: "Actions",
    billingPreview: "Preview",
    billingClose: "Close",
    billingPrint: "Print",
    billingDownloadPdf: "Download PDF",
    billingPreparingPdf: "Preparing PDF...",
    billingBrandName: "MADHUSANKA TAILORS",
    billingAddress: "No.29, Super Market Lane, Dankotuwa.",
    billingTelShort: "Tel",
    billingMobileShort: "Mobile",
    billingNameShort: "Name",
    billingTelephoneShort: "Telephone",
    billingNoShort: "No.",
    billingDateShort: "Date",
    billingDescription: "Description",
    billingRsShort: "Rs.",
    billingCtsShort: "Cts.",
    billingTotalShort: "Total",
    billingTerms:
      "Wedding garments must be returned on the agreed date. Damage or loss will be charged according to the amount determined by the establishment. Late returns are subject to a Rs. 200/- charge per day.",
    billingCustomerSignature: "Customer Signature",
    billingAuthorizedSignature: "Authorized Signature",
    billingErrorBillNo: "Please enter the bill number.",
    billingErrorCustomer: "Please enter the customer name.",
    billingErrorPhone:
      "Please enter the customer phone number. It is used as the Customer ID.",
    billingErrorPhoneInvalid:
      "Customer phone number must contain exactly 10 digits.",
    billingErrorItem: "Please enter a quantity for at least one bill item.",
    billingErrorOtherItem: "Please enter a name for the Other / Custom Item.",
    billingErrorAdvance: "Paid amount cannot be greater than the total amount.",
    billingErrorDuplicate: "Bill number {number} is already used.",
    billingToastSaved: "Bill saved successfully.",
    billingToastUpdated: "Bill updated successfully.",
    billingToastDeleted: "Bill deleted successfully.",
    billingToastPdf: "Bill PDF downloaded successfully.",
    billingConfirmDelete: "Delete bill {number}?",
    billingConfirmClear:
      "Clear all customer, payment and item details and start a new bill?",
    loginPageTitle: "Login | Madhusanka Tailors",
  },
  si: {
    pageTitle: "බ්ලේසර් උකස් කළමනාකරණය | මධුසංඛ ටේලර්ස්",
    appTitle: "Blazer Rental Management",
    businessName: "මධුසංඛ ටේලර්ස්",
    langEnglish: "English",
    langSinhala: "සිංහල",
    statTotalBookings: "මුළු වෙන්කිරීම්",
    statActiveRentals: "ක්‍රියාත්මක උකස්",
    statOverdueItems: "ප්‍රමාද වූ අයිතම",
    statTodayReturns: "අද ආපසු දිය යුතු",
    statTodayGoingBlazers: "අද ගෙන යන බ්ලේසර්",
    statOutstandingBalance: "ගෙවීමට ඇති ශේෂය",
    analyticsDailySales: "දිනික මුදල",
    analyticsMonthlyRevenue: "මාසික ආදායම",
    analyticsTopColors: "වඩා අලෙවිය වන වර්ණ",
    analyticsOverdueRate: "ප්‍රමාද අනුපාතය",
    analyticsTodaySummary: "අද කළ වෙන්කිරීම්",
    analyticsViewHistory: "ඉතිහාසය බලන්න →",
    analyticsHistoryLabel: "විකුණුම් ඉතිහාසය",
    analyticsDailyHistoryTitle: "දිනික විකුණුම් ඉතිහාසය",
    analyticsMonthlyHistoryTitle: "මාසික ආදායම් ඉතිහාසය",
    analyticsDate: "දිනය",
    analyticsMonth: "මාසය",
    analyticsBookingsCount: "වෙන්කිරීම්",
    analyticsRevenue: "ආදායම",
    analyticsMonthSummary: "මෙම මාසය",
    analyticsColorSummary: "වඩා වැඩිවී මන්දගාමී වර්ණය",
    analyticsOverdueSummary: "අපේක්ෂා කරන ප්‍රමාද වෙන්කිරීම්",
    calendarTitle: "කුලී දින දර්ශනය",
    calendarSubtitle: "ගැනීම් සහ ආපසු දීම් එකම තැනකින් බලන්න",
    calendarPickup: "ගැනීම",
    calendarUpcoming: "ඉදිරි ගන්නා දිනය",
    calendarReturn: "ආපසු දෙන දිනය",
    calendarOverdue: "ප්‍රමාද",
    calendarTodayReminderOption:
      "අද ගන්නා දිනය සඳහා WhatsApp මතක් කිරීම සක්‍රීය කරන්න",
    calendarNoBookings: "මෙම දිනයට වෙන්කිරීම් නොමැත.",
    calendarToday: "අද",
    calendarCollapse: "දින දර්ශනය වසන්න",
    calendarExpand: "දින දර්ශනය දිගහරින්න",
    btnWhatsAppReminder: "WhatsApp මතක් කිරීම",
    whatsAppPickupReminder:
      "ආයුබෝවන් {name}, ඔබගේ බ්ලේසර් එක ලබාගන්නා දිනය අද ({date}) බව මතක් කරමු. එය ඔබ වෙනුවෙන් සූදානම් කර ඇත.\n\nඔබ දැනටමත් බ්ලේසර් එක ලබාගෙන ඇත්නම්, කරුණාකර මෙම පණිවිඩය නොසලකා හරින්න.\n\n⚠️ විශේෂ දැනුම්දීමයි: කරුණාකර මෙම අංකයට සාමාන්‍ය දුරකථන ඇමතුම් (Normal Calls) ලබාගැනීමෙන් වළකින්න. මෙම දුරකථන අංකය අප ආයතනය විසින් WhatsApp පණිවිඩ සඳහා පමණක් පවත්වාගෙන යනු ලබයි. ඔබට යමක් විමසීමට හෝ දැනගැනීමට අවශ්‍ය නම් කරුණාකර 0778601003 අංකයට Normal Call හෝ WhatsApp මගින් සම්බන්ධ වන්න.\n\nමධුසංඛ ටේලර්ස්, දන්කොටුව",
    whatsAppReturnReminder:
      "ආයුබෝවන් {name}, ඔයාගේ බ්ලේසර් එක රිටන් කරන්න තියෙන්නේ අද {date} කියලා පොඩි මතක් කිරීමක්! ස්තුතියි.\n\nඔබ දැනටමත් බ්ලේසර් එක ආපසු ලබා දී ඇත්නම්, කරුණාකර මෙම පණිවිඩය නොසලකා හරින්න.\n\n⚠️ විශේෂ දැනුම්දීමයි: කරුණාකර මෙම අංකයට සාමාන්‍ය දුරකථන ඇමතුම් (Normal Calls) ලබාගැනීමෙන් වළකින්න. මෙම දුරකථන අංකය අප ආයතනය විසින් WhatsApp පණිවිඩ සඳහා පමණක් පවත්වාගෙන යනු ලබයි. ඔබට යමක් විමසීමට හෝ දැනගැනීමට අවශ්‍ය නම් කරුණාකර 0778601003 අංකයට Normal Call හෝ WhatsApp මගින් සම්බන්ධ වන්න.\n\nමධුසංඛ ටේලර්ස්, දන්කොටුව\n\nඔබගේ අදහස් දැනගැනීමට අපි කැමතියි!\n👉 අපට review එකක් ලබා දෙන්න ⭐\nhttps://g.page/r/CWe0j4fj9KpbEBE/review",
    whatsAppOverdueReminder:
      "ආයුබෝවන් {name}, ඔබගේ බ්ලේසර් එක ආපසු ගෙවීමට නියමිත දිනය වූයේ {date} දිනයයි. මේදින අවසන් වීමෙන් බ්ලේසර් එක ප්‍රමාද වී ඇති නිසා, කරුණාකර හැකි ඉක්මනින් ආපසු ගෙන්වා යවන්න.\n\nඔබ දැනටමත් බ්ලේසර් එක ආපසු ලබා දී ඇත්නම්, කරුණාකර මෙම පණිවිඩය නොසලකා හරින්න.\n\n⚠️ විශේෂ දැනුම්දීමයි: කරුණාකර මෙම අංකයට සාමාන්‍ය දුරකථන ඇමතුම් (Normal Calls) ලබාගැනීමෙන් වළකින්න. මෙම දුරකථන අංකය අප ආයතනය විසින් WhatsApp පණිවිඩ සඳහා පමණක් පවත්වාගෙන යනු ලබයි. ඔබට යමක් විමසීමට හෝ දැනගැනීමට අවශ්‍ය නම් කරුණාකර 0778601003 අංකයට Normal Call හෝ WhatsApp මගින් සම්බන්ධ වන්න.\n\nමධුසංඛ ටේලර්ස්, දන්කොටුව",
    whatsAppUpcomingReminder:
      "ආයුබෝවන් {name}, ඔබගේ ඉදිරි බ්ලේසර් වෙන්කිරීම {date} දිනට ඇති බව මතක් කරමු. ඔබව හමුවීමට බලාපොරොත්තු වෙමු.\n\nඔබ දැනටමත් බ්ලේසර් එක ලබාගෙන ඇත්නම්, කරුණාකර මෙම පණිවිඩය නොසලකා හරින්න.\n\n⚠️ විශේෂ දැනුම්දීමයි: කරුණාකර මෙම අංකයට සාමාන්‍ය දුරකථන ඇමතුම් (Normal Calls) ලබාගැනීමෙන් වළකින්න. මෙම දුරකථන අංකය අප ආයතනය විසින් WhatsApp පණිවිඩ සඳහා පමණක් පවත්වාගෙන යනු ලබයි. ඔබට යමක් විමසීමට හෝ දැනගැනීමට අවශ්‍ය නම් කරුණාකර 0778601003 අංකයට Normal Call හෝ WhatsApp මගින් සම්බන්ධ වන්න.\n\nමධුසංඛ ටේලර්ස්, දන්කොටුව", analyticsNoData: "දත්ත නැත",
    formNewTitle: "නව උකස් වෙන්කිරීම",
    formNewSubtitle: "නව උකස් වාර්තාවක් සෑදීමට පහත විස්තර පුරවන්න.",
    formEditTitle: "උකස් වෙන්කිරීම සංස්කරණය",
    formEditSubtitle: "{name} (කේතය {code}) සඳහා වෙන්කිරීම සංස්කරණය කරමින්.",
    labelCustomerName: "පාරිභෝගික නම",
    labelPhoneNumber: "දුරකථන අංකය",
    labelPhoneNumber2: "දෙවන දුරකථන අංකය",
    labelBlazerCode: "බ්ලේසර් කේතය",
    labelBlazers: "බ්ලේසර්",
    labelColorName: "වර්ණ නම",
    labelColorType: "වර්ණ වර්ගය",
    colorLight: "සැහැල්ලු වර්ණ",
    colorDark: "තද වර්ණ",
    colorCustom: "අභිරුචි මිල",
    labelCustomPrice: "අභිරුචි මිල (රු.)",
    placeholderCustomPrice: "අවශ්‍ය මිල ඇතුළත් කරන්න",
    labelBookingDate: "වෙන්කිරීම් දිනය",
    labelPickupDate: "ගන්නා දිනය",
    labelReturnDate: "ආපසු දෙන දිනය",
    returnDateHint: "ගන්නා දිනය + 2 දින (සංස්කරණය කළ හැක)",
    returnDialogTitle: "බ්ලේසර් එක ආපසු ලැබුණු බව තහවුරු කරන්න",
    returnDialogHelp: "බ්ලේසර් එක ඇත්තටම ආපසු ලැබුණු දිනය ඇතුළත් කරන්න. එම දිනයෙන් පසු පිරිසිදු කිරීමට දින 2ක් වෙන් වේ.",
    actualReturnDate: "ඇත්තටම ආපසු ලැබුණු දිනය",
    confirmReturned: "ආපසු ලැබුණු බව තහවුරු කරන්න",
    btnRebook: "බ්ලේසර් නැවත වෙන්කරන්න",
    blazersHint:
      "මෙම පාරිභෝගිකයා සඳහා එක් හෝ වැඩි බ්ලේසර් කේත එකතු කරන්න. මුළු මිල ස්වයංක්‍රීයව ගණනය වේ.",
    labelTotalPrice: "මුළු මිල (රු.)",
    labelPayment: "ගෙවීම",
    paymentFull: "සම්පූර්ණයෙන් ගෙවා ඇත",
    paymentFullHint: "පාරිභෝගිකයා දැන් මුළු මුදල ගෙවා ඇත",
    paymentAdvance: "අග්‍රිම පමණයි",
    paymentAdvanceHint: "ඉතිරි මුදල ගන්නා දිනයේ ගෙවයි",
    paymentUnpaid: "ගෙවා නැත",
    paymentUnpaidHint: "බ්ලේසර් ආපසු දෙන විට ගෙවන්න",
    labelPaidNow: "දැන් ගෙවූ මුදල (රු.)",
    labelPaymentStatus: "තත්ත්වය",
    labelBalanceOnPickup: "ගන්නා දිනයේ ඉතිරි මුදල",
    paymentAllPaid: "සම්පූර්ණයෙන් ගෙවා ඇත",
    paymentDueShort: "ඉතිරි",
    paymentNotPaid: "තවම ගෙවා නැත",
    paymentDueOnReturn: "ආපසු දෙන විට {amount} ගෙවිය යුතුය",
    paymentPaidSoFar: "{amount} දක්වා ගෙවා ඇත",
    labelAdvancePaid: "අග්‍රිම ගෙවීම (රු.)",
    labelBalanceDue: "ඉතිරි ශේෂය (රු.)",
    labelDepositType: "තැන්පතු / තබාගත් හැඳුනුම්පත",
    labelStatus: "තත්ත්වය",
    labelNotes: "අමතර සටහන්",
    notesHint: "විකල්ප — මෙම වෙන්කිරීම සඳහා අමතර විස්තර එකතු කරන්න.",
    depositNationalId: "ජාතික හැඳුනුම්පත",
    depositDrivingLicense: "රියදුරු බලපත්‍ර",
    depositCash: "මුදල් තැන්පතු",
    depositNone: "නැත",
    statusPending: "අපේක්ෂා කරමින්",
    statusReturned: "ආපසු ලබා දුන්",
    btnSaveBooking: "වෙන්කිරීම සුරකින්න",
    btnNewBooking: "නව වෙන්කිරීම බ්ලේසර්",
    btnAddBlazer: "බ්ලේසර් එකතු කරන්න",
    btnRemoveBlazer: "බ්ලේසර් ඉවත් කරන්න",
    btnUpdateBooking: "වෙන්කිරීම යාවත්කාලීන කරන්න",
    btnCancelEdit: "සංස්කරණය අවලංගු කරන්න",
    dashboardTitle: "උකස් පුවරුව",
    dashboardSubtitle: "ප්‍රමාද කළමනාකරණය සහිත සියලු වෙන්කිරීම්",
    searchPlaceholder: "කේතය, නම, දුරකථනය සොයන්න...",
    filterDateField: "දිනය අනුව පෙරහන්",
    filterBookingDate: "වෙන්කිරීම් දිනය",
    filterPickupDate: "ගන්නා දිනය",
    filterReturnDate: "ආපසු දෙන දිනය",
    filterFromDate: "සිට",
    filterToDate: "දක්වා",
    btnClearFilters: "පෙරහන් ඉවත් කරන්න",
    filterAll: "සියල්ල",
    filterPickupsToday: "අද ගන්නා",
    filterReturnsToday: "ආපසු දිය යුතු",
    filterOverdue: "ප්‍රමාද",
    filterPending: "අපේක්ෂා කරමින්",
    filterReturned: "ආපසු ලබා දුන්",
    filterBalance: "ශේෂය",
    toolsLabel: "වාර්තා සහ මෙවලම්",
    btnExportCsv: "CSV / Excel අපනයනය කරන්න",
    btnBackupData: "සම්පූර්ණ උපස්ථය බාගන්න",
    backupHint: "වාර්තා සහ විගණන සඳහා JSON ගොනුවකි.",
    restoreBackupLabel: "උපස්ථය ප්‍රතිස්ථාපනය",
    restoreBackupHint:
      "ප්‍රතිස්ථාපනය කිරීමට පෙර JSON උපස්ථයක් තෝරා පෙරදසුන බලන්න.",
    restorePreviewLabel: "උපස්ථ පෙරදසුන",
    restorePreviewTitle: "උපස්ථ වාර්තා පරීක්ෂා කරන්න",
    restorePreviewCount: "වෙන්කිරීම් වාර්තා {count} ක් හමු විය.",
    restorePreviewMore: "තවත් වාර්තා {count} ක් පෙන්වා නැත.",
    restorePreviewChoice:
      "පවතින වෙන්කිරීම් තබා ගැනීමට එකතු කරන්න තෝරන්න. සියල්ල ප්‍රතිස්ථාපනය කිරීමට ප්‍රතිස්ථාපනය තෝරන්න.",
    btnRestoreMerge: "පවතින දත්ත සමඟ එකතු කරන්න",
    btnRestoreReplace: "සියලු දත්ත ප්‍රතිස්ථාපනය",
    helpTitle: "ඉක්මන් උදව්",
    helpText:
      "විස්තර මඟින් බැලීම, සංස්කරණය, රිසිට් ප්‍රින්ට් කිරීම, ඉතිරි මුදල් ගැනීම හෝ ආපසු ලබා දුන් ලෙස සලකුණු කිරීම කරන්න.",
    mobileCardsHint: "ප්‍රධාන තොරතුරු පහත — සම්පූර්ණ විස්තර සඳහා Details ඔබන්න",
    tableScrollHint: "සියලු තොරතුරු බලන්න තිරය තල්ලු කරන්න",
    emptyNoResults: "ඔබේ පෙරහන් වලට ගැලපෙන වෙන්කිරීම් නැත",
    emptyNoResultsSubtitle: "සෙවුම් පාඨය හෝ දින පරාසය වෙනස් කර බලන්න.",
    thBooking: "වෙන්කිරීම",
    thName: "නම",
    thPhone: "දුරකථන",
    thCode: "කේතය",
    thColor: "වර්ණ",
    thPickup: "ගන්නා දිනය",
    thReturn: "ආපසු දෙන දිනය",
    thPrice: "මිල",
    thPayment: "ගෙවීම",
    thAdvance: "අග්‍රිම",
    thBalance: "ශේෂය",
    thDeposit: "තැන්පතු/හැඳුනුම්",
    thNotes: "සටහන්",
    thDetails: "විස්තර",
    thStatus: "තත්ත්වය",
    thActions: "ක්‍රියා",
    badgeReturned: "ආපසු ලබා දුන්",
    badgeOverdue: "ප්‍රමාද",
    badgeGoingToday: "අද ගෙන යයි",
    badgeUpcoming: "ඉදිරියට",
    badgeDueToday: "අද ආපසු දිය යුතු",
    badgePending: "අපේක්ෂා කරමින්",
    btnReturned: "ආපසු ලබා දුන්",
    btnCollectBalance: "ඉතිරි මුදල ගන්න",
    btnDownloadReceipt: "PDF රිසිට් බාගන්න / බෙදාගන්න",
    btnShareWhatsApp: "WhatsApp හරහා යවන්න",
    btnViewDetails: "විස්තර",
    btnEdit: "සංස්කරණය",
    btnDelete: "මකන්න",
    emptyTitle: "තවම උකස් වෙන්කිරීම් නැත",
    emptySubtitle: "ඔබේ පළමු උකස් වෙන්කිරීම සෑදීමට ඉහත නව වෙන්කිරීම තෝරන්න.",
    footerText: "© 2026 Madhusanka Tailor. All rights reserved.",
    placeholderFullName: "සම්පූර්ණ නම",
    placeholderBlazerCode: "උදා: 01, 05",
    placeholderColorName: "උදා: නේවි නිල",
    placeholderNotes:
      "උදා: අලුත්වැඩියාව අවශ්‍ය, සෙනසුරාදා විවාහය, විශේෂ උපදෙස්...",
    alertRequiredFields: "කරුණාකර අවශ්‍ය සියලුම ක්ෂේත්‍ර පුරවන්න.",
    dialogErrorTitle: "පෝරමය පරීක්ෂා කරන්න",
    dialogConfirmTitle: "කරුණාකර තහවුරු කරන්න",
    dialogOK: "හරි",
    dialogConfirm: "තහවුරු කරන්න",
    dialogCancel: "අවලංගු කරන්න",
    dialogDelete: "මකන්න",
    dialogClear: "හිස් කරන්න",
    alertPhoneNumberInvalid: "දුරකථන අංකයේ ඉලක්කම් හරියටම 10ක් තිබිය යුතුය.",
    phoneDigitsProgress: "ඉලක්කම් {count}/10ක් ඇතුළත් කර ඇත.",
    phoneDigitsValid: "ඉලක්කම් 10 සම්පූර්ණයි.",
    phoneDigitsInvalid: "හරියටම ඉලක්කම් 10ක් ඇතුළත් කරන්න.",
    alertBlazerRequired: "සෑම බ්ලේසර් එකකටම කේතය සහ වර්ණය ඇතුළත් කරන්න.",
    alertAdvanceRequired: "පාරිභෝගිකයා දැන් ගෙවූ මුදල ඇතුළත් කරන්න.",
    alertAdvanceTooMuch:
      "ගෙවූ මුදල මුළු මිලට වඩා අඩු විය යුතුය. සම්පූර්ණ ගෙවීම තෝරන්න.",
    confirmDelete: "{name} (කේත {code}) සඳහා වෙන්කිරීම මකන්නද?",
    loginTitle: "පිවිසෙන්න",
    loginSubtitle: "ඕනෑම උපාංගයකින් ඔබේ උකස් දත්ත වලට පිවිසෙන්න.",
    labelUsername: "පරිශීලක නාමය",
    labelPassword: "මුරපදය",
    placeholderUsername: "පරිශීලක නාමය",
    placeholderPassword: "මුරපදය",
    btnLogin: "පිවිසෙන්න",
    btnLoggingIn: "පිවිසෙමින්...",
    btnLogout: "පිටවීම",
    loginErrorInvalid: "වැරදි පරිශීලක නාමය හෝ මුරපදය. නැවත උත්සාහ කරන්න.",
    loginErrorGeneric: "පිවිසිය නොහැක. අන්තර්ජාල සම්බන්ධතාව පරීක්ෂා කරන්න.",
    loginCloudNote: "පිවිසීමෙන් පසු දත්ත cloud වෙත sync වේ.",
    syncLoading: "දත්ත load වෙමින්...",
    syncSaving: "සුරකිමින්...",
    syncSaved: "සියල්ල සුරකින ලදී",
    syncError: "Sync දෝෂය — සම්බන්ධතාව පරීක්ෂා කරන්න",
    toastBookingSaved: "වෙන්කිරීම සාර්ථකව සුරකින ලදී.",
    toastBookingUpdated: "වෙන්කිරීම සාර්ථකව යාවත්කාලීන කරන ලදී.",
    toastBookingDeleted: "වෙන්කිරීම සාර්ථකව මකා හරින ලදී.",
    toastBookingReturned: "වෙන්කිරීම ආපසු ලබා දුන් ලෙස සලකුණු කරන ලදී.",
    toastBalanceCollected: "ඉතිරි මුදල ගෙන ඇත — දැන් සම්පූර්ණයෙන් ගෙවා ඇත.",
    toastExportedCsv: "වෙන්කිරීම් CSV ලෙස අපනයනය කරන ලදී.",
    toastBackupCreated: "උපස්ථ ගොනුව බාගත විය.",
    toastNoDataToExport: "අපනයනය කිරීමට වෙන්කිරීම් නැත.",
    toastReceiptDownloaded: "රිසිට් සාර්ථකව බාගත විය.",
    toastReceiptShared: "රිසිට් බෙදාගැනීමට සූදානම්.",
    shareReceiptTitle: "උකස් රිසිට්",
    shareReceiptText: "{name} සඳහා උකස් රිසිට්",
    shareReceiptWhatsAppText:
      "ආයුබෝවන් {name}, ඔබගේ කුලී e-රිසිට්පත සූදානම්. කරුණාකර PDF එක අමුණා ඇත.",
    shareBillWhatsAppText:
      "ආයුබෝවන් {name}, ඔබගේ බිල් අංක {number} සූදානම්. කරුණාකර PDF එක අමුණා ඇත.",
    toastWhatsAppPhoneMissing:
      "WhatsApp හරහා යැවීමට පෙර පාරිභෝගික මොබයිල් අංකයක් එක් කරන්න.",
    toastPdfUnavailable:
      "PDF බාගත කිරීම නොමැත. අන්තර්ජාල සම්බන්ධතාවය පරීක්ෂා කර නැවත උත්සාහ කරන්න.",
    toastRestoreInvalid:
      "මෙම උපස්ථ ගොනුව වලංගු නැත හෝ වෙන්කිරීම් වාර්තා නොමැත.",
    toastRestoreSuccess: "උපස්ථය සාර්ථකව ප්‍රතිස්ථාපනය කරන ලදී.",
    confirmRestoreMerge:
      "උපස්ථ වාර්තා {count} ක් පවතින වෙන්කිරීම් සමඟ එකතු කරන්නද?",
    confirmRestoreReplace:
      "පවතින සියලුම වෙන්කිරීම් උපස්ථ වාර්තා {count} කින් ප්‍රතිස්ථාපනය කරන්නද? මෙය ආපසු හැරවිය නොහැක.",
    toastSyncError: "Sync අසාර්ථකයි. ඔබේ සම්බන්ධතාවය පරීක්ෂා කරන්න.",
    detailModalLabel: "වෙන්කිරීම් විස්තර",
    detailBlazerNumber: "බ්ලේසර් {number}",
    emptyBlazers: "බ්ලේසර් ලැයිස්තුගත කර නැත.",
    btnBilling: "+ බිල්",
    btnShoes: "+ සපත්තු විකුණුම් සහ තොගය",
    navRentals: "වෙන්කිරීම්",
    navBilling: "බිල්",
    navShoes: "සපත්තු",
    offlineMode:
      "අන්තර්ජාල සම්බන්ධතාව නැත. වෙනස්කම් මෙම උපාංගයේ සුරැකී නැවත සම්බන්ධ වූ විට sync වේ.",
    backOnline: "නැවත සම්බන්ධ විය. නවතම වෙනස්කම් sync කරමින්...",
    billingPageTitle: "බිල් පද්ධතිය | මධුසංක ටේලර්ස්",
    billingAppTitle: "ඩිජිටල් බිල් පද්ධතිය",
    billingBackRentals: "බ්ලේසර් කුලී කළමනාකරණය",
    billingStatBills: "සුරකින ලද බිල්",
    billingStatCustomers: "පාරිභෝගික පැතිකඩ",
    billingStatTotal: "මුළු බිල් මුදල",
    billingStatAdvance: "මුළු ලැබුණු මුදල",
    billingStatBalance: "ගෙවීමට ඇති ශේෂය",
    billingNewBill: "නව බිල",
    billingEditBill: "බිල් අංක {number} සංස්කරණය",
    billingFormHint:
      "බිල් විස්තර ඇතුළත් කරන්න. බිල් අංකය ඔබ විසින්ම ඇතුළත් කළ යුතුය.",
    billingClearForm: "හිස් කර නව බිලක් අරඹන්න",
    billingBillNo: "බිල් අංකය",
    billingBillNoPlaceholder: "බිල් අංකය ඇතුළත් කරන්න",
    billingBillDate: "බිල් දිනය",
    billingCustomerName: "පාරිභෝගික නම",
    billingCustomerPlaceholder: "පාරිභෝගික නම ඇතුළත් කරන්න",
    billingTelephone: "දුරකථන අංකය",
    billingTelephoneCustomerId: "දුරකථන අංකය / පාරිභෝගික ID",
    billingPhoneCustomerHint:
      "අත්‍යවශ්‍ය නොවේ. එකම දුරකථන අංකය බිල් එකම පාරිභෝගික පැතිකඩකට ස්වයංක්‍රීයව සම්බන්ධ කරයි.",
    billingReceivedDate: "ලබාගත් දිනය",
    billingDeliveryDate: "ආපසු භාර දිය යුතු දිනය",
    billingAdvance: "අත්තිකාරම් මුදල (රු.)",
    billingPaymentStatus: "ගෙවීම් තත්ත්වය",
    billingPaymentUnpaid: "ගෙවා නැත",
    billingPaymentAdvance: "අත්තිකාරම් / කොටසක් ගෙවා ඇත",
    billingPaymentFull: "සම්පූර්ණයෙන් ගෙවා ඇත",
    billingPaidAmount: "ගෙවූ මුදල (රු.)",
    billingPaidShort: "ගෙවූ මුදල",
    billingPaymentUnpaidHint: "තවම මුදලක් ගෙවා නැත. මුළු මුදලම ගෙවීමට ඇත.",
    billingPaymentAdvanceHint:
      "දැන් ලැබුණු මුදල ඇතුළත් කරන්න. ඉතිරි මුදල ස්වයංක්‍රීයව ගණනය වේ.",
    billingPaymentFullHint:
      "මුළු බිල් මුදල ස්වයංක්‍රීයව ගෙවා ඇත ලෙස සලකුණු වේ.",
    billingCollectBalance: "ඉතිරි මුදල ගන්න",
    billingConfirmCollectBalance:
      "බිල් අංක {number} සඳහා {amount} ලබාගෙන සම්පූර්ණයෙන් ගෙවා ඇත ලෙස සලකුණු කරන්නද?",
    billingToastBalanceCollected:
      "ඉතිරි මුදල ලබාගන්නා ලදී. බිල දැන් සම්පූර්ණයෙන් ගෙවා ඇත.",
    billingOtherItemName: "වෙනත් අයිතමයේ නම",
    billingOtherItemPlaceholder: "අයිතමයේ නම ඇතුළත් කරන්න...",
    billingAddItemHint:
      "තෝරාගැනීමක් සෑම විටම නව පේළියක් එක් කරයි. අවශ්‍ය වාර ගණනක් “වෙනත්” තෝරාගත හැක.",
    billingRemoveItem: "ඉවත් කරන්න",
    billingItemAction: "ක්‍රියාව",
    billingItems: "බිල් අයිතම",
    billingItemsHint:
      "අයිතම එකින් එක එක් කරන්න. ඔබ එක් කරන අනුපිළිවෙළටම ඒවා බිලේ පෙන්වයි.",
    billingSelectItem: "1. එක් කිරීමට අයිතමයක් තෝරන්න",
    billingSelectItemPlaceholder: "එක් කිරීමට අයිතමයක් තෝරන්න...",
    billingSelectedItems: "එක් කළ අයිතම (බිල් අනුපිළිවෙළ)",
    billingNoSelectedItems: "තවම අයිතම එක් කර නැත. ඉහළින් අයිතමයක් තෝරන්න.",
    billingItem: "අයිතමය",
    billingQty: "ප්‍රමාණය",
    billingUnitPrice: "ඒකක මිල (රු.)",
    billingAmount: "මුදල (රු.)",
    billingTotal: "මුළු මුදල",
    billingAdvanceShort: "අත්තිකාරම්",
    billingBalance: "ඉතිරි මුදල",
    billingSave: "බිල සුරකින්න",
    billingSavePreview: "සුරකින්න සහ පෙරදසුන බලන්න",
    billingUpdate: "බිල යාවත්කාලීන කරන්න",
    billingUpdatePreview: "යාවත්කාලීන කර පෙරදසුන බලන්න",
    billingSavingNow: "සුරකිමින්...",
    billingUpdatingNow: "යාවත්කාලීන කරමින්...",
    billingCustomerProfiles: "පාරිභෝගික පැතිකඩ",
    billingCustomerProfilesHint:
      "දුරකථන අංකය පාරිභෝගික ID ලෙස භාවිතා වේ. එකම අංකයට අදාළ සියලු බිල් එකම පැතිකඩ තුළ තබා ගනී.",
    billingCustomerSearchPlaceholder: "නම හෝ දුරකථන අංකය සොයන්න...",
    billingCustomerEmpty: "තවම පාරිභෝගික පැතිකඩ නොමැත.",
    billingCustomerEmptyHint:
      "දුරකථන අංකයක් සමඟ බිලක් සුරකින්න. පැතිකඩ ස්වයංක්‍රීයව සෑදේ.",
    billingCustomerNoMatch: "ඔබගේ සෙවුමට ගැළපෙන පාරිභෝගික පැතිකඩක් නොමැත.",
    billingCustomerNoMatchHint: "වෙනත් නමක් හෝ දුරකථන අංකයක් උත්සාහ කරන්න.",
    billingCustomerId: "පාරිභෝගික ID / දුරකථන",
    billingCustomerProfile: "පාරිභෝගික පැතිකඩ",
    billingBillsCount: "බිල්",
    billingAllBillsTotal: "සියලු බිල්වල මුළු මුදල",
    billingLastBill: "අවසන් බිල",
    billingViewBillHistory: "සියලු බිල් බලන්න",
    billingViewBills: "බිල් බලන්න",
    billingBillHistory: "බිල් ඉතිහාසය",
    billingShowingRange: "{total} න් {from}-{to} පෙන්වයි",
    billingPrevious: "පෙර",
    billingNext: "ඊළඟ",
    billingOneBill: "බිල් 1",
    billingManyBills: "බිල් {count}",
    billingUnknownCustomer: "නම නොදන්නා පාරිභෝගිකයා",
    billingSavedBills: "සුරකින ලද බිල්",
    billingSavedHint:
      "Cloud එකේ සුරකින බිල් පෙරදසුන්, සංස්කරණය, PDF බාගැනීම හෝ මකා දැමීම කළ හැක.",
    billingSearchPlaceholder: "බිල් අංකය, පාරිභෝගික නම, දුරකථනය සොයන්න...",
    billingEmpty: "තවම සුරකින ලද බිල් නොමැත.",
    billingEmptyHint: "ඉහත පෝරමය භාවිතයෙන් පළමු බිල සකස් කරන්න.",
    billingActions: "ක්‍රියා",
    billingPreview: "පෙරදසුන",
    billingClose: "වසන්න",
    billingPrint: "මුද්‍රණය",
    billingDownloadPdf: "PDF බාගන්න",
    billingPreparingPdf: "PDF සකස් කරමින්...",
    billingBrandName: "මධුසංඛ ටේලර්ස්",
    billingAddress: "නො.29, සුපර් මාකට් ලේන්, දන්කොටුව.",
    billingTelShort: "දුරකථන",
    billingMobileShort: "මොබයිල්",
    billingNameShort: "නම",
    billingTelephoneShort: "දුරකථන",
    billingNoShort: "අංකය",
    billingDateShort: "දිනය",
    billingDescription: "විස්තරය",
    billingRsShort: "රු.",
    billingCtsShort: "ශත",
    billingTotalShort: "මුළු මුදල",
    billingTerms:
      "ඔබ ලබාගන්නා මංගල ඇඳුම් නියමිත දිනට ආපසු භාර දිය යුතු අතර, කිසියම් පලුදු වීමක් හෝ අලාභහානියක් සිදු වූවහොත් ඒ සඳහා ආයතනය විසින් නියම කරනු ලබන ගෙවීම් සිදු කළ යුතුය. නියමිත දිනට ආපසු භාර නොදුනහොත් එක් දිනකට රු. 200/- බැගින් දඩ මුදලක් අය කෙරේ.",
    billingCustomerSignature: "පාරිභෝගික අත්සන",
    billingAuthorizedSignature: "බලයලත් අත්සන",
    billingErrorBillNo: "කරුණාකර බිල් අංකය ඇතුළත් කරන්න.",
    billingErrorCustomer: "කරුණාකර පාරිභෝගික නම ඇතුළත් කරන්න.",
    billingErrorPhone:
      "කරුණාකර පාරිභෝගික දුරකථන අංකය ඇතුළත් කරන්න. එය පාරිභෝගික ID ලෙස භාවිතා වේ.",
    billingErrorPhoneInvalid:
      "පාරිභෝගික දුරකථන අංකයේ ඉලක්කම් හරියටම 10ක් තිබිය යුතුය.",
    billingErrorItem: "කරුණාකර අවම වශයෙන් එක් අයිතමයක ප්‍රමාණයක් ඇතුළත් කරන්න.",
    billingErrorOtherItem: "කරුණාකර වෙනත් / අභිරුචි අයිතමයේ නම ඇතුළත් කරන්න.",
    billingErrorAdvance: "ගෙවූ මුදල මුළු මුදලට වඩා වැඩි විය නොහැක.",
    billingErrorDuplicate: "බිල් අංක {number} දැනටමත් භාවිතා කර ඇත.",
    billingToastSaved: "බිල සාර්ථකව සුරකින ලදී.",
    billingToastUpdated: "බිල සාර්ථකව යාවත්කාලීන කරන ලදී.",
    billingToastDeleted: "බිල සාර්ථකව මකා දමන ලදී.",
    billingToastPdf: "බිල් PDF එක සාර්ථකව බාගත විය.",
    billingConfirmDelete: "බිල් අංක {number} මකා දමන්නද?",
    billingConfirmClear:
      "පාරිභෝගික, ගෙවීම් සහ අයිතම සියල්ල හිස් කර නව බිලක් ආරම්භ කරන්නද?",
    loginPageTitle: "පිවිසීම | මධුසංඛ ටේලර්ස්",
  },
};

const depositLabels = {
  "National ID": "depositNationalId",
  "Driving License": "depositDrivingLicense",
  "Cash Deposit": "depositCash",
  None: "depositNone",
};

const colorTypeLabels = {
  "Light Color": "colorLight",
  "Dark Color": "colorDark",
  "Custom Price": "colorCustom",
};

const statusLabels = {
  Pending: "statusPending",
  Returned: "statusReturned",
};

let currentLocale = localStorage.getItem(LOCALE_KEY) || "en";

function getLocale() {
  return currentLocale;
}

function updateDocumentTitle() {
  const isLoginPage = document.getElementById("loginForm");
  const isBillingPage = document.getElementById("billingApp");

  if (isLoginPage) {
    document.title = t("loginPageTitle");
  } else if (isBillingPage) {
    document.title = t("billingPageTitle");
  } else {
    document.title = t("pageTitle");
  }
}

function setLocale(locale) {
  if (!translations[locale]) return;
  currentLocale = locale;
  localStorage.setItem(LOCALE_KEY, locale);
  document.documentElement.lang = locale === "si" ? "si" : "en";
  updateDocumentTitle();
  applyI18n();
  updateLangButtons();
  window.dispatchEvent(new CustomEvent("localechange"));
}

function t(key, params = {}) {
  const str = translations[currentLocale][key] ?? translations.en[key] ?? key;
  return str.replace(/\{(\w+)\}/g, (_, k) =>
    params[k] != null ? params[k] : `{${k}}`,
  );
}

function translateDeposit(value) {
  const key = depositLabels[value];
  return key ? t(key) : value;
}

function translateColorType(value) {
  const key = colorTypeLabels[value];
  return key ? t(key) : value;
}

function translateStatus(value) {
  const key = statusLabels[value];
  return key ? t(key) : value;
}

function getDateLocale() {
  return currentLocale === "si" ? "si-LK" : "en-LK";
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-i18n-option]").forEach((el) => {
    el.textContent = t(el.dataset.i18nOption);
  });

  const lightLabel = document.querySelector('[data-i18n-color="light"]');
  const darkLabel = document.querySelector('[data-i18n-color="dark"]');
  if (lightLabel) {
    lightLabel.innerHTML = `${t("colorLight")} <span class="text-slate-400">(Rs. 2000)</span>`;
  }
  if (darkLabel) {
    darkLabel.innerHTML = `${t("colorDark")} <span class="text-slate-400">(Rs. 1750)</span>`;
  }
}

function updateLangButtons() {
  const enBtn = document.getElementById("langEn");
  const siBtn = document.getElementById("langSi");
  if (!enBtn || !siBtn) return;

  const active = "bg-white text-brand-800 shadow-sm";
  const inactive = "text-brand-100 hover:text-white hover:bg-brand-700";

  enBtn.className = `px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${currentLocale === "en" ? active : inactive}`;
  siBtn.className = `px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${currentLocale === "si" ? active : inactive}`;
}

function initI18n() {
  document.documentElement.lang = currentLocale === "si" ? "si" : "en";
  updateDocumentTitle();
  applyI18n();
  updateLangButtons();

  document
    .getElementById("langEn")
    ?.addEventListener("click", () => setLocale("en"));
  document
    .getElementById("langSi")
    ?.addEventListener("click", () => setLocale("si"));
}

document.addEventListener("DOMContentLoaded", initI18n);

/**
 * Base class for report controllers.
 */
function Wl_Report_View_ReportViewControllerAbstract()
{
  // Empty constructor.
}

/**
 * Controller for "Account Balance History" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.AccountHistoryReportController = 1907;

/**
 * Controls appointment summary report in list format.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.Appointment_SummaryReportController = 1520;

/**
 * Controller for "Batch Reconciliation Summary" (Approved) report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ApprovedReportController = 1558;

/**
 * Controller for "Batch Report".
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.BatchReportController = 1286;

/**
 * Controller of the page "Billing History" (WL-97155): the list of the bills of WellnessLiving of the business.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.BillingHistoryReportController = 2668;

/**
 * "Appointment Booking Flow report" view controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.BookingFlowReportController = 1052;

/**
 * "Bulk Charges" batch detail report controller.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.BulkChargesDetailReportController = 2326;

/**
 * "Bulk Charges" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.BulkChargesReportController = 2317;

/**
 * "Business Hours" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.BusinessHoursReportController = 1454;

/**
 * "Marketing Campaigns" detail report controller.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.CampaignDetailReportController = 1778;

/**
 * "Marketing Campaigns" list report controller.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.CampaignListReportController = 1762;

/**
 * Controller for "Cash Reconciliation Summary" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.Cash_SummaryReportController = 1573;

/**
 * Controller for "Statement History" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ClientStatementHistoryReportController = 2224;

/**
 * Controller for "Sales per Client" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.Client_SummaryReport_SummaryReportController = 1296;

/**
 * Controller for "YOY Sales Comparison" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.CompareListReportController = 1276;

/**
 * "Contact History" report controller.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ContactHistoryClientReportController = 1691;

/**
 * "Contact History" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ContactHistoryClientReportTableController = 1693;

/**
 * "Contact History" report controller.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ContactHistoryReportController = 1667;

/**
 * "Contact History" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ContactHistoryReportTableController = 1690;

/**
 * Controller for {@link \Wl\Collector\Report\DebtReport} report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.DebtReportController = 1272;

/**
 * "Enterprise Client Details" report controller.
 * Chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.DetailListReportChartController = 1511;

/**
 * Franchise client detail report controller.
 * Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.DetailListReportController = 1503;

/**
 * "Enterprise Client Details" report controller.
 * Year-over-year chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.DetailListReportYoyController = 1512;

/**
 * Controls detailed appointment analysis report in chart format.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.DetailReportChartController = 1527;

/**
 * Controls detailed appointment analysis report in list format.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.DetailReportController = 1521;

/**
 * "Leads by location" report of a franchisor on the Next-Gen Dashboard.
 * Is developed as microservice. This class only provides access validation and URL generation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.EnterpriseLeadReportController = 2571;

/**
 * "Example report" view controller. Chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ExampleReportChartController = 925;

/**
 * "Example report" view controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ExampleReportController = 920;

/**
 * "Royalties And Fees By Location" corporate report page controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.FeeLocationReportController = 1704;

/**
 * "Membership Details by Location" report of a franchisor on the Next-Gen Dashboard.
 * Is developed as microservice. This class only provides access validation and URL generation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.FranchiseDetailReportController = 2626;

/**
 * "Memberships Summary by Location" report of a franchisor on the Next-Gen Dashboard.
 * Is developed as microservice. This class only provides access validation and URL generation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.FranchiseSummaryReportController = 2623;

/**
 * External attendance report of a franchisor.
 * Is developed as microservice. This class only provides access validation and URL generation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.FranchisorAttendanceReportController = 2496;

/**
 * Controller for the "Guest Pass History" report shown on the client profile under Account.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.GuestPassHistoryReportController = 2217;

/**
 * "Inventory On Hand" report page controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.InventoryReportController = 1728;

/**
 * "Lead by location" report page controller. Chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.LeadByLocationReportChartController = 1452;

/**
 * "Lead by location" report page controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.LeadByLocationReportController = 1453;

/**
 * "Leads by location" report page controller. Year-over-year representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.LeadByLocationReportYoyController = 1462;

/**
 * Controller for "Lead Management Report".
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.LeadManagementReportController = 1792;

/**
 * Controller for "Sales Summary by Revenue Category" report. Chart view.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ListReportChartController = 1270;

/**
 * Controller for "Sales Summary by Revenue Category" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ListReportController = 1269;

/**
 * Controller for "Sales Details by Revenue Category" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ListRevenueReportController = 1263;

/**
 * "Location Assets" franchise report view controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.LocationAssetReportController = 2238;

/**
 * Controller for "Balance Due Report".
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.LoginAccountReportController = 1359;

/**
 * "Gift cards by location report" view controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.LoginFranchiseCouponReportController = 1386;

/**
 * "Belts" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.LoginRankReportController = 1618;

/**
 * "Email History" report controller.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MailHistoryReportController = 1698;

/**
 * "Email History" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MailHistoryReportTableController = 1699;

/**
 * "All clients" report controller. Chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MemberAllReportChartController = 753;

/**
 * "All clients" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MemberAllReportController = 754;

/**
 * "All clients" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MemberAllReportTableController = 751;

/**
 * "All clients" report controller. Year-over-year chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MemberAllReportYoyController = 841;

/**
 * "Client Data" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MemberProfileReportController = 2330;

/**
 * "All clients" report controller (this report used for the "Clients" link accessed from the top nav or WL menu).
 * Chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MemberReportChartController = 1304;

/**
 * "All clients" report controller (this report used for the "Clients" link accessed from the top nav or WL menu).
 * Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MemberReportController = 1288;

/**
 * "All clients" report controller (this report used for the "Clients" link accessed from the top nav or WL menu).
 * Year-over-year chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MemberReportYoyController = 1305;

/**
 * "Enterprise Reports -> Memberships Details by Location" report controller. Chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MembershipDetailReportChartController = 1495;

/**
 * "Enterprise Reports -> Memberships Details by Location" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MembershipDetailReportController = 1447;

/**
 * "Enterprise Reports -> Memberships Details by Location" report controller. Year-over-year representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MembershipDetailReportYoyController = 1496;

/**
 * External membership report.
 * Is developed as microservice. This class only provides access validation and URL generation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MembershipReportController = 2355;

/**
 * Franchise "Memberships Summary by Location" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.MembershipSummaryReportController = 1499;

/**
 * Controller for "Sales Summary by Payment Method" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.PayMethod_SummaryReport_SummaryReportController = 1397;

/**
 * "Stripe Payout Reconciliation" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.PayoutReconciliationReportController = 1253;

/**
 * "Cost of Goods Sold" report controller.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ProductCostItemReportController = 899;

/**
 * Controller for "Transformation Log" report that includes all clients.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ProgressLogClientReportController = 1855;

/**
 * Progress Log (Transformation Log) report view controller. Chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ProgressLogListReportPageChartController = 1848;

/**
 * Progress Log (Transformation Log) report view controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ProgressLogListReportPageController = 1872;

/**
 * Controller for "Sales Details by Location" corporate report. Table view.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.PurchaseFranchiseLocationReportController = 962;

/**
 * "Sales Details By Location" report page controller, table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.PurchaseFranchiseLocationReportPageController = 1036;

/**
 * Main controller for "Sales Summary By Location" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.PurchaseFranchiseLocationSummaryReportController = 1023;

/**
 * Controller for "Sales Summary By Location" corporate report page.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.PurchaseFranchiseLocationSummaryReportPageController = 1039;

/**
 * Controller for "Sales Summary By Location" franchisee report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.PurchaseLocationSummaryReportController = 1030;

/**
 * Sales Summary By Location report page, chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.PurchaseLocationSummaryReportPageChartController = 1047;

/**
 * "Sales Summary By Location" report page controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.PurchaseLocationSummaryReportPageController = 1044;

/**
 * Sales Summary By Location report page, year-over-year chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.PurchaseLocationSummaryReportPageYoyController = 1048;

/**
 * Controller for "Tips Earned Details".
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.PurchaseTipReportController = 1669;

/**
 * Controller for "Tips Earned Summary".
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.PurchaseTipSumReportController = 1665;

/**
 * Page of the report "Recurring Appointments". The table of the series of the business.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.RepeatReportController = 2646;

/**
 * View controller for {@link \Thoth\ReportCore\QueryEngine\Report\ReportQueryReport}.
 *
 * Renders a registry-stored SQL report in table mode.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.ReportQueryReportController = 2229;

/**
 * Controller for {@link \Wl\Business\Account\Revenue\Processing\RevenueProcessingReport}.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.RevenueProcessingReportController = 1162;

/**
 * "Sales and Attendance Summary" report page controller.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.SalesCloseoutReportPageController = 1567;

/**
 * Controller for "Batch Reconciliation Summary" (Settled) report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.SettledReportController = 1559;

/**
 * Controller of the report "Dates not booked" of the page "Dates not booked".
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.SkipDateReportController = 2658;

/**
 * Controller of the page "Dates not booked".
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.SkipReportPageController = 2655;

/**
 * Controller of the report "Series that stopped booking" of the page "Dates not booked".
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.SkipStopReportController = 2660;

/**
 * "SMS History" report controller.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.SmsHistoryReportController = 2194;

/**
 * "SMS History" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.SmsHistoryReportTableController = 2195;

/**
 * Controller for "Payroll Details".
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.StaffPayDetailReportController = 1745;

/**
 * Controller for "Payroll Summary".
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.StaffPaySummaryReportController = 1752;

/**
 * Controller for "Enterprise Status" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.StatusListReportController = 1449;

/**
 * "Batch Reconciliation Summary" report page controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.SummaryReportPageController = 1563;

/**
 * Controller for "Sales Summary by Purchase Options" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.Summary_SummaryReportController = 1265;

/**
 * Controller of report "All Transactions (item view)"
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.TransactionAllItemReportController = 752;

/**
 * Controller of  client's 'Purchases' report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.TransactionAllItemStaffClientReportController = 1322;

/**
 * Controller for report about user's transactions.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.TransactionAllPaymentClientReportController = 1256;

/**
 * Controller of report "All Transactions (payment view)"
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.TransactionAllPaymentReportController = 800;

/**
 * Controller of client's report "Transactions"
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.TransactionAllPaymentStaffClientReportController = 1323;

/**
 * "All transactions" report page controller. Chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.TransactionAllReportPageChartController = 803;

/**
 * "All transactions" report page controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.TransactionAllReportPageController = 802;

/**
 * "All transactions" report page controller. Year-over-year representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.TransactionAllReportPageYoyController = 845;

/**
 * Controller for {@link \Wl\Collector\Report\TransactionCollectorReport} report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.TransactionCollectorReportController = 1298;

/**
 * "Failed Transactions" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.TransactionFailReportController = 1351;

/**
 * Controller for {@link \Wl\Collector\Report\TransactionReport} report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.TransactionReportController = 1291;

/**
 * Controller for "Purchase Option Usage Summary" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.UsageReportController = 1579;

/**
 * Controls list report for attendance.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitBuySummaryReportController = 1555;

/**
 * Franchise "Cross-Location Visit Details" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitFranchiseLocationCrossDetailReportController = 1473;

/**
 * Franchise "Cross-Location Visit Summary" report controller. Chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitFranchiseLocationCrossDetailSummaryReportChartController = 1479;

/**
 * Franchise "Cross-Location Visit Summary" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitFranchiseLocationCrossDetailSummaryReportController = 1478;

/**
 * Franchisee "Cross-Location Visit Details" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitFranchiseeLocationCrossDetailReportController = 1471;

/**
 * Franchisee "Cross-Location Visit Summary" report controller. Chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitFranchiseeLocationCrossDetailSummaryReportChartController = 1476;

/**
 * Franchisee "Cross-Location Visit Summary" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitFranchiseeLocationCrossDetailSummaryReportController = 1475;

/**
 * Controls list for "Lifetime Value & Visit Milestones" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitLifetimeReportController = 1741;

/**
 * "Cross-Location Visit Details" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitLocationCrossDetailReportController = 1457;

/**
 * "Cross-Location Visit Summary" report controller. Chart representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitLocationCrossDetailSummaryReportChartController = 1481;

/**
 * "Cross-Location Visit Summary" report controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitLocationCrossDetailSummaryReportController = 1482;

/**
 * "Visits Remaining" report page controller. Table representation.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitRemainReportController = 1629;

/**
 * Controller for "Revenue by Service" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitRevenueDetailReportController = 1607;

/**
 * Controller for "Service Revenue Summary" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitRevenueServiceReportController = 1604;

/**
 * Controller for "Revenue by Service Type" report.
 *
 * @type {number}
 */
Wl_Report_View_ReportViewControllerAbstract.VisitRevenueServiceTypeReportController = 1601;

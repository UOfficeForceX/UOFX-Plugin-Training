namespace Ede.Uofx.Customize.Web.Models
{
    public class SignEventRequest
    {
        public required SignEventModel SignEvent { get; set; }
    }

    /// <summary>
    /// 簽核事件模型
    /// </summary>
    public class SignEventModel
    {
        public required string Action { get; set; }

        public required string Applicant { get; set; }

        public required string Signer { get; set; }

        public required string CurrentSiteCode { get; set; }

        public required string PreviousSiteCode { get; set; }

        public string? TargetSiteCode { get; set; }
        public string? CurrentTaskResult { get; set; }
        public string? PreviousTaskResult { get; set; }
    }
}

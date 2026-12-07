using Ede.Uofx.Customize.Web.Models;
using Microsoft.AspNetCore.Mvc;

namespace Ede.Uofx.Customize.Web.Controllers
{
    [Route("api/external")]
    [ApiController]
    [Produces("application/json")]
    public class ExternalController : ControllerBase
    {
        /// <summary>
        /// 簽核事件
        /// 接收申請、簽核、退回、取回或狀態變更事件。
        /// </summary>
        [HttpPost("signEvent")]
        public IActionResult SignEvent([Bind] SignEventRequest model)
        {
            var logMessage = model.SignEvent.Action switch
            {
                "Apply" => "收到申請事件",
                "Sign" => "收到簽核事件",
                "Return" => "收到退回事件",
                "Retrieve" => "收到取回事件",
                "ChangeResult" => "收到狀態變更事件",
                _ => null
            };

            Console.WriteLine(logMessage);

            return Ok(new
            {
                success = true,
                message = "事件接收成功"
            });
        }

        /// <summary>
        /// 外部簽核節點
        /// </summary>
        [HttpPost("signNodes")]
        public IActionResult SignNodes()
        {
            var result = new
            {
                signableNodes = new List<object>
                {
                    new
                    {
                        code = "myNodeCode1",
                        note = (string?)null,
                        approverSetting = new
                        {
                            userTypes = new[] { "Field" },
                            custom = (object?)null,
                            field = new
                            {
                                code = "ExternalSign",
                                signType = 1
                            },
                            plugin = (object?)null
                        },
                        decisionSetting = new
                        {
                            defaultDecisionSetting = new
                            {
                                inherit = true,
                                allowedDisapprove = true,
                                allowedReturn = true,
                                allowDirectSendToReturner = false,
                                allowedAdditionalBranch = false,
                                allowedCounterBranch = false,
                                additionalBranchSetting = new
                                {
                                    additionalBranchType = 0,
                                    custom = (object?)null
                                },
                                counterBranchSetting = new
                                {
                                    counterBranchType = 0,
                                    custom = (object?)null
                                }
                            }
                        },
                        completeRuleSetting = new
                        {
                            completeRule = 0
                        },
                        noSignerSkipSetting = new
                        {
                            inherit = false,
                            allowedSkip = true
                        },
                        skipSetting = new
                        {
                            inherit = true,
                            allowedSkip = true
                        },
                        fieldPermissionSettings = Array.Empty<object>()
                    }
                }
            };
            return Ok(result);
        }
    }
}

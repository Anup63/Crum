using Crum.Controllers.Model;
using Crum.Servicelayer;
using Microsoft.AspNetCore.Mvc;

namespace Crum.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CrumController : ControllerBase
    {
        private readonly ICrumSL _crumSL;

        public CrumController(ICrumSL crumSL)
        {
            _crumSL = crumSL;
        }

        [HttpPost("CreateRecord")]
        public async Task<IActionResult> CreateRecord([FromBody] CreateRecordRequest request)
        {
            CreateRecordResponse response;

            try
            {
                
                response = await _crumSL.CreateRecord(request)
                           ?? new CreateRecordResponse
                           {
                               IsSuccess = false,
                               Message = "Service returned null response."
                           };
            }
            catch (Exception ex)
            {
                
                response = new CreateRecordResponse
                {
                    IsSuccess = false,
                    Message = ex.Message
                };
            }

            return Ok(response);
        }

        [HttpGet("ReadRecord")]
        public async Task<IActionResult> ReadRecord()
        {
            ReadRecordResponse? response = null;
            try
            {

                response = await _crumSL.ReadRecord();

            }
            catch (Exception ex)
            {

#pragma warning disable CS8602 // Dereference of a possibly null reference.
                response.IsSuccess = false;
#pragma warning restore CS8602 // Dereference of a possibly null reference.
                response.Message = "Exception Message : " + ex.Message;
            }

            return Ok(response);
        }
        [HttpPut("UpdateRecord")]
        public async Task<IActionResult> UpdateRecord(UpdateRecordRequest request)
        {
            UpdateRecordResponse? response = null;
            try
            {
                response = await _crumSL.UpdateRecord(request);
            }
            catch (Exception ex)
            {
#pragma warning disable CS8602 // Dereference of a possibly null reference.
                response.IsSuccess = false;
#pragma warning restore CS8602 // Dereference of a possibly null reference.
                response.Message = "Exception Message : " + ex.Message;
            }

            return Ok(response);
        }
        [HttpPost("DeleteRecord")]
        public async Task<IActionResult> DeleteRecord(DeleteRecordRequest request)
        {
            DeleteRecordResponse? response = null;
            try
            {
                response = await _crumSL.DeleteRecord(request);
            }
            catch (Exception ex)
            {
#pragma warning disable CS8602 // Dereference of a possibly null reference.
                response.IsSuccess = false;
#pragma warning restore CS8602 // Dereference of a possibly null reference.
                response.Message = "Exception Message : " + ex.Message;
            }

            return Ok(response);
        }




    }
}

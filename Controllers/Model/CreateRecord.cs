namespace Crum.Controllers.Model
{
    public class CreateRecordRequest

    {
        public string? Name { get; set; }
        public int Age { get; set; }


    }
    public class CreateRecordResponse
    {
        public bool IsSuccess { get; set; }

        public string? Message { get; set; }



    }

}

namespace Crum.Controllers.Model
{
    public class UpdateRecordRequest
    {
        public int Id { get; set; }
        public string? Name { get; set; }
        public int Age { get; set; }
    }

    public class UpdateRecordResponse

    {
        public bool IsSuccess { get; set; }
        public string? Message { get; set; }
    }
}


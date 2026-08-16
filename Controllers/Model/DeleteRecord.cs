namespace Crum.Controllers.Model
{
   
        public class DeleteRecordRequest
        {
            public int Id { get; set; }
        }

        public class DeleteRecordResponse
        {
            public bool IsSuccess { get; set; }
            public string? Message { get; set; }
            public DeletedRecord? deletedRecord { get; set; }  // Renamed for clarity
        }

        public class DeletedRecord
        {
            public int ID { get; set; }
            public string? Name { get; set; }
            public int Age { get; set; }
        }

    
}

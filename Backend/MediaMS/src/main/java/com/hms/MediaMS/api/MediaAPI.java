package com.hms.MediaMS.api;

import java.io.IOException;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.hms.MediaMS.dto.MediaFileDTO;
import com.hms.MediaMS.entity.MediaFile;
import com.hms.MediaMS.exception.HmsException;
import com.hms.MediaMS.service.MediaService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/media")
@RequiredArgsConstructor
public class MediaAPI {
  private final MediaService mediaService;

  @PostMapping("/upload")
  public ResponseEntity<MediaFileDTO> uploadFile(@RequestParam("file") MultipartFile file) {
    try {
      MediaFileDTO mediaFileDTO = mediaService.storeFile(file);
      return ResponseEntity.ok(mediaFileDTO);
    } catch (IOException e) {
      return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
    }
  }

  @GetMapping("/get/{id}")
  public ResponseEntity<byte[]> getFile(@PathVariable Long id) throws HmsException {
    Optional<MediaFile> mediaFileOpt = mediaService.getFile(id);
    if (mediaFileOpt.isPresent()) {
      MediaFile mediaFile = mediaFileOpt.get();
      return ResponseEntity.ok()
          .header("Content-Disposition", "attachment; filename=\"" + mediaFile.getName() + "\"")
          .body(mediaFile.getData());
    } else {
      return ResponseEntity.notFound().build();
    }
  }
}
